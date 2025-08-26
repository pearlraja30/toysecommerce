import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';

export const Checkout = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      shippingAddress: '',
      paymentMethod: '',
    },
    validationSchema: Yup.object({
      shippingAddress: Yup.string().required('Required'),
      paymentMethod: Yup.string().required('Required'),
    }),
    onSubmit: (values) => {
      console.log(values);
      navigate('/order-confirmation');
    },
  });

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>
      {/* Checkout form */}
    </Box>
  );
};
