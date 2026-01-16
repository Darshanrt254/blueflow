import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
    Box,
    Paper,
    Stepper,
    Step,
    StepLabel,
    Button,
    Typography,
    TextField,
    Grid,
    CircularProgress,
    Alert,
} from '@mui/material';
import { toast } from 'react-toastify';
import { registerCompany } from '../api/companyApi';

const steps = ['Basic Information', 'Address Details', 'Additional Info'];

const CompanyRegistrationForm = ({ onSuccess }) => {
    const [activeStep, setActiveStep] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
        trigger,
        getValues,
    } = useForm();

    const handleNext = async () => {
        let fieldsToValidate = [];

        switch (activeStep) {
            case 0:
                fieldsToValidate = ['company_name', 'industry'];
                break;
            case 1:
                fieldsToValidate = ['address', 'city', 'state', 'country', 'postal_code'];
                break;
            default:
                break;
        }

        const isValid = await trigger(fieldsToValidate);

        if (isValid) {
            if (activeStep === steps.length - 1) {
                handleFormSubmit();
            } else {
                setActiveStep((prev) => prev + 1);
            }
        }
    };

    const handleBack = () => {
        setActiveStep((prev) => prev - 1);
    };

    const handleFormSubmit = async () => {
        try {
            setLoading(true);
            setError('');

            const formData = getValues();
            const response = await registerCompany(formData);

            toast.success('Company registered successfully!');
            onSuccess();
        } catch (err) {
            const errorMessage = err.message || 'Failed to register company';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const renderStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <Grid container spacing={2}>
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
                    </Grid>
                );

            case 1:
                return (
                    <Grid container spacing={2}>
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
                    </Grid>
                );

            case 2:
                return (
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Website (Optional)" {...register('website')} />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                multiline
                                rows={4}
                                label="Company Description (Optional)"
                                {...register('description')}
                            />
                        </Grid>
                    </Grid>
                );

            default:
                return null;
        }
    };

    return (
        <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
                Company Registration
            </Typography>

            <Stepper activeStep={activeStep} sx={{ mt: 3, mb: 4 }}>
                {steps.map((label) => (
                    <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                    </Step>
                ))}
            </Stepper>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <Box sx={{ minHeight: 200 }}>{renderStepContent(activeStep)}</Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                <Button disabled={activeStep === 0} onClick={handleBack}>
                    Back
                </Button>
                <Button variant="contained" onClick={handleNext} disabled={loading}>
                    {loading ? (
                        <CircularProgress size={24} color="inherit" />
                    ) : activeStep === steps.length - 1 ? (
                        'Submit'
                    ) : (
                        'Next'
                    )}
                </Button>
            </Box>
        </Paper>
    );
};

export default CompanyRegistrationForm;
