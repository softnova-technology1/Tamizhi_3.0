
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
          <div className={log.scrollHeader}>
            <h3 className={log.welcomeHome}>Welcome Back!</h3>
            <div className={log.scrollOrnament}>
              <span />
              <i>✦</i>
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
            <div className={log.contains}>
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

                <div className={homePage ? log.inputGroup : ''}>
                  {homePage && <Mail size={16} className={log.inputIcon} />}
                  <Form.Control
                    size="sm"
                    type="text"
                    list="autocompleteOff"
                    autoComplete="nope"
                    required
                    value={fieldValue.emailOrphone}
                    name="emailOrphone"
                    placeholder="Email Address"
                    className={`${log.input} ${homePage ? log.inputModal : ''}`}
                    onChange={(event) =>
                      handleChange('emailOrphone', event.target.value)
                    }
                  />
                </div>
                <div className={homePage ? log.inputGroup : ''}>
                  {homePage && <Lock size={16} className={log.inputIcon} />}
                  <Form.Control
                    size="sm"
                    type={`${fieldValue.showPassword ? 'text' : 'password'}`}
                    list="autocompleteOff"
                    value={fieldValue.password}
                    autoComplete="nope"
                    required
                    placeholder="Enter Password"
                    style={{ marginTop: homePage ? '12px' : '' }}
                    className={`${log.inputpass} ${homePage ? log.inputModal : ''}`}
                    onChange={(event) =>
                      handleChange('password', event.target.value)
                    }
                  />
                  {homePage && (
                    <button
                      type="button"
                      className={log.eyeToggle}
                      aria-label={fieldValue.showPassword ? 'Hide password' : 'Show password'}
                      onClick={() => handleChange('showPassword', !fieldValue.showPassword)}
                    >
                      {fieldValue.showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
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
                    <Link to="/reset-password">
                      <p className={log.forgot} style={homePage ? { paddingTop: '10px', fontSize: '1.15rem' } : undefined}>Forgot Password?</p>
                    </Link>
                  </div>
                </div>
                <div className={log.buttons}>
                  <Button
                    variant="secondary"
                    className={log.buttontxt}
                    type="submit"
                    onSubmit={(event) => handleSubmit(event)}
                  >
                    Log In
                  </Button>
                </div>
              </ReactRouterForm>
              <Link to="/signup">
                <p className={log.create}>Create an Account</p>
              </Link>
              <div className={log.divider}>
                <hr className={log.hrLine} />
                <span>
                  <b>or</b>
                </span>
                <hr className={log.hrLine} />
              </div>
              <div className={log.centerbutton}>
                <Suspense fallback={<Spinner loading={loading} />}>
                  <GoogleLogin
                    onSuccess={(credentialResponse) => {
                      handleGoogleSubmit(credentialResponse.credential);
                    }}
                    onError={() => setResponse('error')}
                  />
                </Suspense>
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
