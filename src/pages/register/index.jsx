import { useEffect, useState } from 'react';
import styles from './styles.module.css';
import { register, resetState } from '../../redux/slices/authSclice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '' });
  const { email, password, confirmPassword } = formData;

  useEffect(() => {
    if (isSuccess) {
      navigate('/login');
    }
    return () => {
      dispatch(resetState());
    };
  }, [isSuccess, navigate, dispatch]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    dispatch(register({ email, password }));
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          value={email}
          placeholder="Email"
          required
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          value={password}
          placeholder="Password"
          required
          onChange={handleChange}
        />
        <input
          type="confirmPassword"
          name="confirmPassword"
          value={confirmPassword}
          placeholder="Confirm Password"
          required
          onChange={handleChange}
        />
        <button type="submit" disabled={isLoading}>
          Register
        </button>
        {isError && <p className={styles.message}>{message}</p>}
        {isSuccess && <p className={styles.message}>Registration successful</p>}
      </form>
    </div>
  );
}

export default Register;
