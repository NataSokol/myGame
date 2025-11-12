import React from 'react';
import styles from './SignInForm.module.css';
import type { FormProps } from 'antd';
import { Button, Form, Input, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/shared/hooks/reduxHooks';
import { signIn } from '@/entities/user';
import { unwrapResult } from '@reduxjs/toolkit';
import { ROUTES } from '@/app/router/routes';

type SignInFormType = {
  email: string;
  password: string;
};

export const SignInForm: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const onFinish: FormProps<SignInFormType>['onFinish'] = async (values) => {
    try {
      const resultAction = await dispatch(signIn(values));
      unwrapResult(resultAction);
      navigate(ROUTES.HOME);
    } catch (error) {
      console.error('Sign in failed:', error);
      message.error('Sign in failed');
    }
  };

  return (
    <Form
      name='basic'
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      autoComplete='off'
      className={styles.form}
    >
      <Form.Item<SignInFormType>
        label='Email'
        name='email'
        hasFeedback
        help
        initialValue='email@example.com'
        tooltip={<p>234567876543</p>}
        validateDebounce={2000}
        rules={[
          { required: true, message: 'Please input your email!' },
          { type: 'email', message: 'Please input correct email!' },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item<SignInFormType>
        label='Password'
        name='password'
        hasFeedback
        help={<p>HELP!</p>}
        required
        rules={[{ required: true, message: 'Please input your password!' }]}
      >
        <Input.Password />
      </Form.Item>

      <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
        <Button type='primary' htmlType='submit'>
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};
