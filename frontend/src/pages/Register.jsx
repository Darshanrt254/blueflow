import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import {
    Container,
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlRadio,
    Radio,
    FormControlLabel,
    Alert,
    CircularProgress,
    Grid,
} from '@mui/material';
import { toast } from 'react-toastify';
import PhoneInput from 'react-phone-input-2';
import { registerUser } from '../api/authApi';

const Register = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm();

    const password = watch('password');

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            setError('');

            // Validate mobile number
            if (!mobileNumber || mobileNumber.length < 10) {
                setError('Please enter a valid mobile number');
                setLoading(false);
                return;
            }

            const userData = {
                email: data.email,
                password: data.password,
                full_name: data.full_name,
                gender: data.gender,
                mobile_no: `+${mobileNumber}`,
                signup_type: 'e',
            };

            const response = await registerUser(userData);

            toast.success(response.message || 'Registration successful!');

            // Navigate to login
            setTimeout(() => {
                navigate('/login');
            }, 1500);
        } catch (err) {
            const errorMessage = err.message || 'Registration failed. Please try again.';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm">
            <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', py: 4 }}>
                <Paper elevation={3} sx={{ p: 4, width: '100%' }}>
                    <Typography variant="h4" component="h1" gutterBottom align="center" fontWeight="600">
                        Create Account
                    </Typography>
                    <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
                        Register to create your company profile
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    {...register('full_name', {
                                        required: 'Full name is required',
                                        minLength: { value: 2, message: 'Name must be at least 2 characters' },
                                        pattern: {
                                            value: /^[a-zA-Z\s]+$/,
                                            message: 'Name can only contain letters and spaces',
                                        },
                                    })}
                                    error={!!errors.full_name}
                                    helperText={errors.full_name?.message}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    type="email"
                                    label="Email"
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: 'Invalid email address',
                                        },
                                    })}
                                    error={!!errors.email}
                                    helperText={errors.email?.message}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <Box>
                                    <Typography variant="body2" sx={{ mb: 1 }}>
                                        Mobile Number
                                    </Typography>
                                    <PhoneInput
                                        country={'in'}
                                        value={mobileNumber}
                                        onChange={setMobileNumber}
                                        inputStyle={{ width: '100%', height: '56px' }}
                                        containerStyle={{ marginBottom: '8px' }}
                                    />
                                </Box>
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    type="password"
                                    label="Password"
                                    {...register('password', {
                                        required: 'Password is required',
                                        minLength: {
                                            value: 8,
                                            message: 'Password must be at least 8 characters',
                                        },
                                        pattern: {
                                            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                                            message: 'Password must contain uppercase, lowercase, and number',
                                        },
                                    })}
                                    error={!!errors.password}
                                    helperText={errors.password?.message}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    type="password"
                                    label="Confirm Password"
                                    {...register('confirmPassword', {
                                        required: 'Please confirm your password',
                                        validate: (value) => value === password || 'Passwords do not match',
                                    })}
                                    error={!!errors.confirmPassword}
                                    helperText={errors.confirmPassword?.message}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <FormControl component="fieldset">
                                    <FormLabel component="legend">Gender</FormLabel>
                                    <RadioGroup row defaultValue="m">
                                        <FormControlLabel
                                            value="m"
                                            control={<Radio {...register('gender', { required: 'Gender is required' })} />}
                                            label="Male"
                                        />
                                        <FormControlLabel
                                            value="f"
                                            control={<Radio {...register('gender')} />}
                                            label="Female"
                                        />
                                        <FormControlLabel
                                            value="o"
                                            control={<Radio {...register('gender')} />}
                                            label="Other"
                                        />
                                    </RadioGroup>
                                </FormControl>
                            </Grid>

                            <Grid item xs={12}>
                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    size="large"
                                    disabled={loading}
                                    sx={{ mt: 2 }}
                                >
                                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Register'}
                                </Button>
                            </Grid>

                            <Grid item xs={12}>
                                <Typography variant="body2" align="center">
                                    Already have an account?{' '}
                                    <Link to="/login" style={{ textDecoration: 'none', color: '#1976d2' }}>
                                        Login here
                                    </Link>
                                </Typography>
                            </Grid>
                        </Grid>
                    </form>
                </Paper>
            </Box>
        </Container>
    );
};

export default Register;
