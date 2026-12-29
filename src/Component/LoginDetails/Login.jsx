
import { Suspense, useContext, useState, lazy } from 'react';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import log from '../../Stylesheet/loginpage.module.css';
import { Button, Col, Container, Row } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import {
  Form as ReactRouterForm,
  useNavigate,
  Link,
  redirect,
} from 'react-router-dom';
import { Context } from '../../Context/contextApi';
import Spinner from '../Spinner';
const GoogleLogin = lazy(() =>
  import('@react-oauth/google').then((mod) => ({ default: mod.GoogleLogin })),
);

export default function Login({ homePage, handleModal }) {
  const [fieldValue, setFieldValue] = useState({
    emailOrphone: '',
    password: '',
    showPassword: false,
  });
  const { handleToken } = useContext(Context);
  const [responseValue, setResponse] = useState(null);
  const [googleResponse, setGoogleResponse] = useState(false);
  const [loading, handleSetLoading] = useState(false);
  const navigate = useNavigate();

  async function fetchWithTimeout(url, options, timeoutMs = 20000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function handleGoogleSubmit(data) {
    try {
      handleSetLoading(true);
      let response = await fetchWithTimeout(
        `${import.meta.env.VITE_APP_BACKEND_URL}/user/login`,
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify({ data }),
        },
      );
      if (!response.ok) {
        throw new Error('Failed to submit');
      } else {
        let responseVal = await response.json();
        if (response.status === 201 && responseVal.token) {
          localStorage.setItem('token', responseVal.token);
          handleToken(responseVal.token);
          if (!homePage) {
            navigate('/');
          } else {
            handleModal();
          }
        } else {
          setGoogleResponse(responseVal.msg);
          setResponse('error');
        }
      }
    } catch (error) {
      setGoogleResponse(
        error.name === 'AbortError'
          ? 'Server is waking up (timeout). Please try again.'
          : error.message,
      );
      setResponse('error');
    } finally {
      handleSetLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const { emailOrphone, password } = fieldValue;
    if (emailOrphone.trim().length > 0 && password.trim().length > 0) {
      let reqData = {
        email: emailOrphone,
        password: password,
      };
      try {
        handleSetLoading(true);
        let response = await fetchWithTimeout(
          `${import.meta.env.VITE_APP_BACKEND_URL}/user/login`,
          {
            method: 'POST',
            headers: {
              'content-type': 'application/json',
            },
            body: JSON.stringify(reqData),
          },
        );
        if (!response.ok) {
          if (response.status === 404 || response.status === 400 || response.status === 401) {
            let responseVal = await response.json();
            setResponse(responseVal.msg || 'Invalid credentials');
          } else {
            throw new Error('Failed to submit');
          }
        } else {
          let responseVal = await response.json();
          if (response.status === 201 && responseVal.token) {
            localStorage.setItem('token', responseVal.token);
            handleToken(responseVal.token);
            if (!homePage) {
              navigate('/');
            } else {
              handleModal();
            }
          } else {
            setResponse(responseVal.msg);
          }
        }
      } catch (error) {
        setResponse(
          error.name === 'AbortError'
            ? 'Server is waking up (timeout). Please try again.'
            : 'error',
        );
      } finally {
        handleSetLoading(false);
      }
    } else {
      setResponse('data-entry-false');
    }
  }

  let responseData = (function () {
    if (responseValue === 'data-entry-false')
      return (
		<p className={log.warning} style={{ width: '100%' }}>
          All fields are mandatory.
        </p>
      );
    else if (responseValue === 'error')
      return (
        <p className={log.danger} style={{ width: '100%' }}>
          Submission Failed. Please try again
        </p>
      );
    else if (responseValue)
      return (
        <p
          className={log.warning}
          style={{ textTransform: 'uppercase', width: '100%' }}
        >
          {responseValue}
        </p>
      );
  })();

  function handleChange(id, value) {
    setFieldValue((pre) => {
      return {
        ...pre,
        [id]: value,
      };
    });
  }

  return (
    <div className={!homePage ? log.sandbg : log.modalWrapper}>
      {loading && <Spinner loading={loading} />}
      {!homePage && (
        <button
          className={log.imageBackButton}
          onClick={() => navigate(-1)}
          title="Back"
        >
          <img src={"https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/bacbtn.webp"} alt="Back" />
        </button>
      )}
      <Container style={{ opacity: loading ? '0.3' : '', padding: homePage ? '0' : '' }}>
        {!homePage && <h1 className={log.welcome}>Welcome Back!</h1>}
        {homePage && (
          <div className={log.manuscriptHeader}>
            <h3 className={log.welcomeHome}>Welcome Back!</h3>
            <p className={log.scrollSubtitle}>Enter the Tamizhi Archives</p>
            <div className={log.scrollOrnament} aria-hidden="true">
              <span />
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                <path d="M8 0L10.5 5L8 10L5.5 5L8 0Z" fill="#9b6428" />
                <circle cx="2" cy="5" r="1.2" fill="#cfa15f" />
                <circle cx="14" cy="5" r="1.2" fill="#cfa15f" />
              </svg>
              <span />
            </div>
          </div>
        )}
        <Row className={`${log.head} align-items-center`} style={{justifyContent:"space-between", margin: 0, minHeight: homePage ? 'auto' : 'calc(100vh - 150px)'}}>
          <Col
            xs={12}
            sm={12}
            md={!homePage ? 6 : 12}
            className={!homePage ? log.forms : log.formsModal}
          >
            <div className={`${log.contains} ${homePage ? log.manuscriptFrame : ''}`}>
              <ReactRouterForm
                method="POST"
                onSubmit={(event) => {
                  handleSubmit(event);
                }}
                autoComplete="off"
                noValidate
              >
                {responseData && responseData}
                {googleResponse && (
                   <p className={log.warning} style={{ width: '100%' }}>
                    {googleResponse}
                  </p>
                )}

                <div className={homePage ? log.olaiField : ''}>
                  {homePage && (
                    <span className={log.olaiEyelet} aria-hidden="true">
                      <Mail size={14} className={log.inputIcon} />
                    </span>
                  )}
                  <div className={homePage ? log.olaiInputStack : ''}>
                    {homePage && <label className={log.olaiLabel}>Email Address</label>}
                    <Form.Control
                      size="sm"
                      type="text"
                      list="autocompleteOff"
                      autoComplete="nope"
                      required
                      value={fieldValue.emailOrphone}
                      name="emailOrphone"
                      placeholder={homePage ? 'you@tamizhi.org' : 'Email Address'}
                      className={homePage ? log.inputModal : log.input}
                      onChange={(event) =>
                        handleChange('emailOrphone', event.target.value)
                      }
                    />
                  </div>
                </div>
                <div className={homePage ? `${log.olaiField} ${log.olaiFieldSecond}` : ''}>
                  {homePage && (
                    <span className={log.olaiEyelet} aria-hidden="true">
                      <Lock size={14} className={log.inputIcon} />
                    </span>
                  )}
                  <div className={homePage ? log.olaiInputStack : ''}>
                    {homePage && <label className={log.olaiLabel}>Password</label>}
                    <Form.Control
                      size="sm"
                      type={`${fieldValue.showPassword ? 'text' : 'password'}`}
                      list="autocompleteOff"
                      value={fieldValue.password}
                      autoComplete="nope"
                      required
                      placeholder={homePage ? '••••••••' : 'Enter Password'}
                      className={homePage ? log.inputModal : log.inputpass}
                      onChange={(event) =>
                        handleChange('password', event.target.value)
                      }
                    />
                  </div>
                  {homePage && (
                    <button
                      type="button"
                      className={log.eyeToggle}
                      aria-label={fieldValue.showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => handleChange('showPassword', !fieldValue.showPassword)}
                    >
                      {fieldValue.showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  )}
                </div>
                <div className={log.flex} style={{ justifyContent: homePage ? 'flex-end' : 'space-between' }}>
                  {!homePage && (
                    <div className={log.checkgap}>
                      <input
                        type="checkbox"
                        className={log.check}
                        value={fieldValue.showPassword}
                        name="showPassword"
                        onChange={(event) =>
                          handleChange('showPassword', event.target.checked)
                        }
                      />
                      <label className={log.label}>Show me</label>
                    </div>
                  )}
                  <div>
                    <Link to="/reset-password" style={{ textDecoration: 'none' }}>
                      <p className={log.forgot} style={homePage ? { paddingTop: '8px', fontSize: '1.2rem' } : undefined}>Forgot Password?</p>
                    </Link>
                  </div>
                </div>
                <div className={log.buttons}>
                  <Button
                    variant="secondary"
                    className={`${log.buttontxt} ${homePage ? log.buttontxtModal : ''}`}
                    type="submit"
                    onSubmit={(event) => handleSubmit(event)}
                  >
                    {homePage ? '✦  Log In  ✦' : 'Log In'}
                  </Button>
                </div>
              </ReactRouterForm>
              <div className={log.divider}>
                <hr className={log.hrLine} />
                <span>
                  <b>or</b>
                </span>
                <hr className={log.hrLine} />
              </div>
              <div className={log.centerbutton}>
                <div className={homePage ? log.googleHeritageWrap : ''}>
                  {homePage && (
                    <div className={log.googleCustomBtn} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                        <path fill="#FBBC05" d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
                      </svg>
                      <span>Continue with Google</span>
                    </div>
                  )}
                  <div className={homePage ? log.googleIframeOverlay : ''}>
                    <Suspense fallback={<Spinner loading={loading} />}>
                      <GoogleLogin
                        width="300"
                        onSuccess={(credentialResponse) => {
                          handleGoogleSubmit(credentialResponse.credential);
                        }}
                        onError={() => setResponse('error')}
                      />
                    </Suspense>
                  </div>
                </div>
              </div>
              <div className={log.signupPrompt}>
                <span>New to Tamizhi? </span>
                <Link to="/signup" style={{ textDecoration: 'none' }}>
                  <span className={log.create}>Create an Account</span>
                </Link>
              </div>
            </div>
          </Col>
          {!homePage && (
            <Col xs={12} sm={12} md={6} className={log.forms1}>
              <div className={log.image}>
                <img src={"https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/FINAL-LOGO.webp"} alt="Thamil-img" className={log.tamilimgs} />
              </div>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
}

export async function action({ request, params }) {
  const data = await request.formData();
  let reqData = {
    email: data.get('emailOrphone'),
    password: data.get('password'),
  };
  try {
    let response = await fetch(
      `${import.meta.env.VITE_APP_BACKEND_URL}/user/login`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify(reqData),
      },
    );

    if (!response.ok) {
      throw new Error('Failed to submit');
    } else {
      let responseVal = await response.json();
      if (response.status === 200 && responseVal.token) {
        localStorage.setItem('token', responseVal.token);
        return redirect('/');
      } else {
        return responseVal.msg;
      }
    }
  } catch (error) {
    return error.message;
  }
}
