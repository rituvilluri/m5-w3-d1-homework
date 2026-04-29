import { useState } from 'react';
import FacebookLogin from '@greatsumini/react-facebook-login';
import './App.css';

function App() {
  const [profile, setProfile] = useState(null);
  const [loginStatus, setLoginStatus] = useState('Ready to connect with Facebook.');
  const facebookAppId = process.env.REACT_APP_FACEBOOK_APP_ID || 'YOUR_FACEBOOK_APP_ID';

  return (
    <div className="App">
      <main className="login-page">
        <section className="login-panel">
          <p className="eyebrow">Facebook Login</p>
          <h1>Sign in with Facebook</h1>
          <p className="intro">
            Connect your account and display the profile details returned by Facebook.
          </p>

          <FacebookLogin
            appId={facebookAppId}
            fields="name,email,picture"
            onSuccess={() => {
              setLoginStatus('Facebook login succeeded.');
            }}
            onFail={(error) => {
              setLoginStatus(`Facebook login failed: ${error.status}`);
            }}
            onProfileSuccess={(response) => {
              setProfile(response);
            }}
            render={({ onClick }) => (
              <button className="facebook-button" type="button" onClick={onClick}>
                Continue with Facebook
              </button>
            )}
          />

          <p className="status">{loginStatus}</p>

          {profile ? (
            <div className="profile-card">
              {profile.picture?.data?.url ? (
                <img src={profile.picture.data.url} alt={profile.name} />
              ) : null}
              <div>
                <h2>{profile.name}</h2>
                <p>{profile.email}</p>
              </div>
            </div>
          ) : (
            <p className="setup-note">
              Add your Facebook App ID to <code>REACT_APP_FACEBOOK_APP_ID</code> before
              testing a real login.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
