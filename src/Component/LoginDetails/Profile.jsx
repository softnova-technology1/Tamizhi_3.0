import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { Mail, Phone, Shield, Calendar, LogIn, User } from 'lucide-react';
import { Context } from '../../Context/contextApi';

export default function Profile() {
  const { tokenContext, findUser } = useContext(Context);

  if (!tokenContext) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div
      style={{
        minHeight: '85vh',
        padding: '120px 20px 60px',
        background:
          'url("https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/sand.webp") center/cover no-repeat',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'EB Garamond', serif",
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          background: 'rgba(20, 15, 11, 0.92)',
          border: '1px solid rgba(207, 161, 95, 0.45)',
          borderRadius: '18px',
          padding: '34px 30px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55)',
          color: '#f5ebd6',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '24px',
          }}
        >
          <div
            style={{
              width: '88px',
              height: '88px',
              borderRadius: '50%',
              padding: '3px',
              background: 'linear-gradient(135deg, #d4af37, #8c6a3e)',
              marginBottom: '14px',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background: '#14110e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                color: '#d4af37',
              }}
            >
              {findUser?.picture ? (
                <img
                  src={findUser.picture}
                  alt={findUser.name || 'Profile'}
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <User size={36} />
              )}
            </div>
          </div>

          <h2
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              color: '#f6e3b4',
              fontSize: '1.8rem',
              margin: '0 0 6px',
            }}
          >
            {findUser?.name || 'Tamizhi Reader'}
          </h2>
          <span
            style={{
              fontSize: '0.85rem',
              padding: '3px 12px',
              borderRadius: '999px',
              background: 'rgba(207, 161, 95, 0.14)',
              border: '1px solid rgba(207, 161, 95, 0.35)',
              color: '#d4af37',
            }}
          >
            {findUser?.authProvider === 'google' ? 'Google Account' : 'Email Account'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            borderTop: '1px solid rgba(207, 161, 95, 0.2)',
            paddingTop: '20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Mail size={18} color="#d4af37" />
            <span>{findUser?.email || '—'}</span>
          </div>
          {findUser?.phone && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Phone size={18} color="#d4af37" />
              <span>{findUser.phone}</span>
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Shield size={18} color="#d4af37" />
            <span>Role: {findUser?.role || 'user'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <LogIn size={18} color="#d4af37" />
            <span>Total Logins: {findUser?.loginCount ?? 1}</span>
          </div>
          {findUser?.createdAt && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Calendar size={18} color="#d4af37" />
              <span>
                Joined: {new Date(findUser.createdAt).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
