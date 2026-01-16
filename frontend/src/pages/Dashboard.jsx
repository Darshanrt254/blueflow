import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
    Container,
    Box,
    Typography,
    Button,
    AppBar,
    Toolbar,
    Card,
    CardContent,
    Grid,
    CircularProgress,
    Alert,
} from '@mui/material';
import { logout } from '../store/slices/authSlice';
import { setCompanyProfile } from '../store/slices/companySlice';
import { getCompanyProfile } from '../api/companyApi';
import { toast } from 'react-toastify';
import CompanyRegistrationForm from '../components/CompanyRegistrationForm';

const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { companyData, hasCompany } = useSelector((state) => state.company);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchCompanyProfile();
    }, []);

    const fetchCompanyProfile = async () => {
        try {
            setLoading(true);
            const response = await getCompanyProfile();
            dispatch(setCompanyProfile(response.data.company));
        } catch (err) {
            if (err.status === 404) {
                // No company profile found - show registration form
                dispatch(setCompanyProfile(null));
            } else {
                setError(err.message || 'Failed to load company profile');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        toast.info('Logged out successfully');
        navigate('/login');
    };

    const handleCompanyRegistered = () => {
        fetchCompanyProfile();
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        Company Portal
                    </Typography>
                    <Typography variant="body2" sx={{ mr: 2 }}>
                        {user?.full_name}
                    </Typography>
                    <Button color="inherit" onClick={() => navigate('/settings')}>
                        Settings
                    </Button>
                    <Button color="inherit" onClick={handleLogout}>
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                {!hasCompany ? (
                    <Box>
                        <Typography variant="h4" gutterBottom>
                            Welcome to Company Portal
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                            Complete your company registration to get started
                        </Typography>
                        <CompanyRegistrationForm onSuccess={handleCompanyRegistered} />
                    </Box>
                ) : (
                    <Box>
                        <Typography variant="h4" gutterBottom>
                            Company Dashboard
                        </Typography>

                        <Grid container spacing={3} sx={{ mt: 2 }}>
                            <Grid item xs={12} md={8}>
                                <Card>
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom>
                                            {companyData?.company_name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Industry:</strong> {companyData?.industry}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Location:</strong> {companyData?.city}, {companyData?.state}, {companyData?.country}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            <strong>Website:</strong>{' '}
                                            {companyData?.website ? (
                                                <a href={companyData.website} target="_blank" rel="noopener noreferrer">
                                                    {companyData.website}
                                                </a>
                                            ) : (
                                                'Not provided'
                                            )}
                                        </Typography>
                                        {companyData?.description && (
                                            <Typography variant="body2" sx={{ mt: 2 }}>
                                                {companyData.description}
                                            </Typography>
                                        )}
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <Card>
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom>
                                            Quick Actions
                                        </Typography>
                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            sx={{ mt: 1 }}
                                            onClick={() => navigate('/settings')}
                                        >
                                            Edit Profile
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>
                    </Box>
                )}
            </Container>
        </>
    );
};

export default Dashboard;
