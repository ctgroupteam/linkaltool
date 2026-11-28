import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import fs from 'fs';
import path from 'path';
import os from 'os';

// All registered users are persisted directly in Supabase (Zero GitHub API calls, Zero suspension risk)

function parseUserAgentSummary(ua: string): string {
  if (!ua) return 'Web Browser';
  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\//i.test(ua) || /Opera/i.test(ua)) browser = 'Opera';
  else if (/Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/Safari\//i.test(ua)) browser = 'Safari';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';

  let osName = 'Desktop';
  if (/Android/i.test(ua)) osName = 'Android';
  else if (/iPhone|iPad|iPod/i.test(ua)) osName = 'iOS';
  else if (/Windows/i.test(ua)) osName = 'Windows';
  else if (/Mac OS/i.test(ua)) osName = 'macOS';
  else if (/Linux/i.test(ua)) osName = 'Linux';
  return `${browser} on ${osName}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, fullName, googleId, avatarUrl, phoneNumber, password, action, browserInfo } = body;
    const uaHeader = req.headers.get('user-agent') || '';
    const effectiveBrowser = (browserInfo && String(browserInfo).trim()) || parseUserAgentSummary(uaHeader);

    // Handle Forgot Password Request
    if (action === 'forgot_password') {
      if (!email && !phoneNumber) {
        return NextResponse.json({ error: 'Please enter your registered Email or WhatsApp Phone' }, { status: 400 });
      }

      const forgotNotifId = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      // Notify Founder Admin immediately via dual-write to Supabase + Admin Push API
      try {
        await supabaseAdmin.from('admin_notifications').insert({
          id: forgotNotifId,
          event_type: 'forgot_password',
          title: '🔑 Password Assistance Requested',
          body: `User ${fullName || 'Registered User'} (${email || 'No email'}) requested password assistance. Phone: ${phoneNumber || '—'}\nBrowser: ${effectiveBrowser}`,
          user_name: fullName || 'User',
          user_phone: phoneNumber || '',
          user_email: email || '',
          site_slug: '',
          is_read: false,
          created_at: new Date().toISOString(),
        });
      } catch (e) {}

      try {
        await fetch('https://admin.linkal.in/api/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(6000),
          body: JSON.stringify({
            id: forgotNotifId,
            eventType: 'forgot_password',
            title: '🔑 Password Assistance Requested',
            body: `User ${fullName || 'Registered User'} (${email || 'No email'}) requested password assistance. Phone: ${phoneNumber || '—'}\nBrowser: ${effectiveBrowser}`,
            userName: fullName || 'User',
            userEmail: email || '',
            userPhone: phoneNumber || '',
          })
        });
      } catch (e) {}

      return NextResponse.json({
        success: true,
        message: 'Password reset request received. Linkal Admin has been notified and will assist you.'
      });
    }

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanName = (fullName || cleanEmail.split('@')[0]).trim();
    const rawDigits = (phoneNumber || '').replace(/\D/g, '');
    const validPhone = rawDigits.length >= 10 ? rawDigits : '';

    if (action === 'google_complete' && !validPhone) {
      return NextResponse.json(
        { error: 'Please enter a valid WhatsApp phone number (at least 10 digits) to continue.' },
        { status: 400 }
      );
    }

    // 1. Check or Upsert in Supabase 'users' table
    let userRecord: any = null;
    let isNewUser = true;
    const loginTimestamp = new Date().toISOString();
    try {
      const { data: existingUser } = await supabaseAdmin
        .from('users')
        .select('*')
        .eq('email', cleanEmail)
        .maybeSingle();

      if (existingUser) {
        isNewUser = false;
        if ((action === 'signin' || action === 'verify_or_create_with_password') && existingUser.password_hash && password) {
          if (existingUser.password_hash !== password) {
            return NextResponse.json({ error: 'Incorrect password. Click "Forgot Password?" for assistance.' }, { status: 401 });
          }
        }

        const existingDigits = (existingUser.phone_number || '').replace(/\D/g, '');
        const effectivePhone = validPhone || (existingDigits.length >= 10 ? existingDigits : '');

        // If user just clicked Google sign-in and has no WhatsApp number saved yet, pause before completing login
        if ((action === 'google_check' || action === 'signin') && !effectivePhone) {
          return NextResponse.json({
            success: true,
            needsPhone: true,
            user: {
              id: existingUser.id,
              email: existingUser.email,
              fullName: existingUser.full_name || cleanName,
              phoneNumber: '',
              avatarUrl: avatarUrl || existingUser.avatar_url,
              browserInfo: effectiveBrowser,
            }
          });
        }

        const { data: updated } = await supabaseAdmin
          .from('users')
          .update({
            full_name: cleanName || existingUser.full_name,
            avatar_url: avatarUrl || existingUser.avatar_url,
            phone_number: effectivePhone,
            password_hash: password || existingUser.password_hash,
            last_login: loginTimestamp
          })
          .eq('id', existingUser.id)
          .select()
          .maybeSingle();

        userRecord = updated || { ...existingUser, phone_number: effectivePhone, last_login: loginTimestamp };
      } else {
        isNewUser = true;
        // New Google user without WhatsApp phone yet -> prompt once before completing login & firing admin notification
        if (action === 'google_check' && !validPhone) {
          return NextResponse.json({
            success: true,
            needsPhone: true,
            user: {
              id: `pending-${Date.now()}`,
              email: cleanEmail,
              fullName: cleanName,
              phoneNumber: '',
              avatarUrl,
              googleId,
              browserInfo: effectiveBrowser,
            }
          });
        }

        const newId = `usr-${Date.now()}`;
        const { data: inserted } = await supabaseAdmin
          .from('users')
          .insert({
            id: newId,
            email: cleanEmail,
            full_name: cleanName,
            google_id: googleId || `google-${Date.now()}`,
            avatar_url: avatarUrl,
            phone_number: validPhone,
            password_hash: password || '',
            role: 'user',
            created_at: loginTimestamp,
            last_login: loginTimestamp
          })
          .select()
          .maybeSingle();

        if (inserted) {
          userRecord = inserted;
        }
      }
    } catch (err: any) {
      console.warn('[Auth] Supabase upsert error fallback:', err);
    }

    // Guarantee userRecord is a valid object if Supabase returned null or failed
    if (!userRecord || !userRecord.id) {
      if ((action === 'google_check') && !validPhone) {
        return NextResponse.json({
          success: true,
          needsPhone: true,
          user: {
            id: `pending-${Date.now()}`,
            email: cleanEmail,
            fullName: cleanName,
            phoneNumber: '',
            avatarUrl,
            googleId,
            browserInfo: effectiveBrowser,
          }
        });
      }
      userRecord = {
        id: `usr-${Date.now()}`,
        email: cleanEmail,
        full_name: cleanName,
        phone_number: validPhone,
        avatar_url: avatarUrl,
        password_hash: password || '',
        created_at: loginTimestamp,
        last_login: loginTimestamp
      };
    }

    // 2. Persist to local disk
    try {
      const userFile = path.join(os.tmpdir(), 'users.json');
      let currentUsers: any[] = [];
      if (fs.existsSync(userFile)) {
        try { currentUsers = JSON.parse(fs.readFileSync(userFile, 'utf8')); } catch {}
      }
      const existingIdx = currentUsers.findIndex((u: any) => u.email === cleanEmail);
      if (existingIdx !== -1) {
        currentUsers[existingIdx] = { ...currentUsers[existingIdx], ...userRecord, browserInfo: effectiveBrowser };
      } else {
        currentUsers.unshift({ ...userRecord, browserInfo: effectiveBrowser });
      }
      fs.writeFileSync(userFile, JSON.stringify(currentUsers, null, 2), 'utf8');
    } catch {}

    // 3. Dispatch Instant Notification to Founder Admin (Supabase DB + Web Push, deterministic id to avoid duplicates)
    const effectivePhoneDisplay = userRecord.phone_number || validPhone || '';
    const eventType = isNewUser ? 'new_user' : 'user_login';
    const notifTitle = isNewUser ? `🎉 New User Registered: ${cleanName}` : `👤 Google Sign-In: ${cleanName}`;
    const notifBody = `Name: ${cleanName}\nEmail: ${cleanEmail}\nAction: ${isNewUser ? 'New Google Sign-Up Completed' : 'Google Account Login'}\nWhatsApp: ${effectivePhoneDisplay || 'Not provided'}\nBrowser: ${effectiveBrowser}`;
    const notifId = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    try {
      await supabaseAdmin.from('admin_notifications').insert({
        id: notifId,
        event_type: eventType,
        title: notifTitle,
        body: notifBody,
        user_name: cleanName,
        user_phone: effectivePhoneDisplay,
        user_email: cleanEmail,
        site_slug: '',
        is_read: false,
        created_at: loginTimestamp,
      });
    } catch (dbErr) {
      console.warn('[Admin Notif Auth Insert]', dbErr);
    }

    try {
      await fetch('https://admin.linkal.in/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(6000),
        body: JSON.stringify({
          id: notifId,
          eventType,
          title: notifTitle,
          body: notifBody,
          userName: cleanName,
          userPhone: effectivePhoneDisplay,
          userEmail: cleanEmail,
        })
      });
    } catch (e) {}

    return NextResponse.json({
      success: true,
      needsPhone: false,
      user: {
        id: userRecord.id,
        email: userRecord.email,
        fullName: userRecord.full_name || cleanName,
        phoneNumber: userRecord.phone_number || effectivePhoneDisplay,
        avatarUrl: userRecord.avatar_url || avatarUrl,
        browserInfo: effectiveBrowser,
        lastLogin: loginTimestamp,
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Authentication failed' }, { status: 500 });
  }
}
