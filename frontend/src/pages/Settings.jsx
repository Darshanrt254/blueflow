import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import {
    Container,
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    CircularProgress,
    AppBar,
    Toolbar,
    Alert,
    Tabs,
    Tab,
} from '@mui/material';
import { toast } from 'react-toastify';
import { logout } from '../store/slices/authSlice';
import { updateCompanyProfile as updateCompanyApi } from '../api/companyApi';
import { updateCompanyProfile } from '../store/slices/companySlice';

const Settings = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { companyData } = useSelector((state) => state.company);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [tabValue, setTabValue] = useState(0);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            company_name: companyData?.company_name || '',
            address: companyData?.address || '',
            city: companyData?.city || '',
            state: companyData?.state || '',
            country: companyData?.country || '',
            postal_code: companyData?.postal_code || '',
            website: companyData?.website || '',
            industry: companyData?.industry || '',
            description: companyData?.description || '',
        },
    });

    const handleLogout = () => {
        dispatch(logout());
        toast.info('Logged out successfully');
        navigate('/login');
    };

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            setError('');

            const response = await updateCompanyApi(data);
            dispatch(updateCompanyProfile(response.data.company));

            toast.success('Company profile updated successfully');
        } catch (err) {
            const errorMessage = err.message || 'Failed to update profile';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        Settings
                    </Typography>
                    <Button color="inherit" onClick={() => navigate('/dashboard')}>
                        Dashboard
                    </Button>
                    <Button color="inherit" onClick={handleLogout}>
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
                <Paper elevation={3} sx={{ p: 3 }}>
                    <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} sx={{ mb: 3 }}>
                        <Tab label="User Profile" />
                        <Tab label="Company Profile" />
                    </Tabs>

                    {tabValue === 0 && (
                        <Box>
                            <Typography variant="h6" gutterBottom>
                                User Information
                            </Typography>
                            <Grid container spacing={2} sx={{ mt: 1 }}>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Name:</strong> {user?.full_name}
                                    </Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Email:</strong> {user?.email}
                                    </Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Mobile:</strong> {user?.mobile_no}
                                    </Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="body2" color="text.secondary">
                                        <strong>Gender:</strong> {user?.gender === 'm' ? 'Male' : user?.gender === 'f' ? 'Female' : 'Other'}
                                    </Typography>
                                </Grid>
                            </Grid>
                        </Box>
                    )}

                    {tabValue === 1 && (
                        <Box>
                            <Typography variant="h6" gutterBottom>
                                Edit Company Profile
                            </Typography>

                            {error && (
                                <Alert severity="error" sx={{ mb: 2 }}>
                                    {error}
                                </Alert>
                            )}

                            <form onSubmit={handleSubmit(onSubmit)}>
                                <Grid container spacing={2} sx={{ mt: 1 }}>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Company Name"
                                            {...register('company_name', { required: 'Company name is required' })}
                                            error={!!errors.company_name}
                                            helperText={errors.company_name?.message}
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Industry"
                                            {...register('industry', { required: 'Industry is required' })}
                                            error={!!errors.industry}
                                            helperText={errors.industry?.message}
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Address"
                                            {...register('address', { required: 'Address is required' })}
                                            error={!!errors.address}
                                            helperText={errors.address?.message}
                                        />
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="City"
                                            {...register('city', { required: 'City is required' })}
                                            error={!!errors.city}
                                            helperText={errors.city?.message}
                                        />
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="State"
                                            {...register('state', { required: 'State is required' })}
                                            error={!!errors.state}
                                            helperText={errors.state?.message}
                                        />
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Country"
                                            {...register('country', { required: 'Country is required' })}
                                            error={!!errors.country}
                                            helperText={errors.country?.message}
                                        />
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Postal Code"
                                            {...register('postal_code', { required: 'Postal code is required' })}
                                            error={!!errors.postal_code}
                                            helperText={errors.postal_code?.message}
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Website"
                                            {...register('website')}
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={4}
                                            label="Description"
                                            {...register('description')}
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            size="large"
                                            disabled={loading}
                                            fullWidth
                                        >
                                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Save Changes'}
                                        </Button>
                                    </Grid>
                                </Grid>
                            </form>
                        </Box>
                    )}
                </Paper>
            </Container>
        </>
    );
};

export default Settings;
