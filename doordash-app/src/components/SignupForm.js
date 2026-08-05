import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input, message, Modal } from 'antd';
import React from 'react';
import { signup } from '../utils';

class SignupForm extends React.Component {
  state = {
    displayModal: false,
    loading: false,
  };

  handleCancel = () => {
    this.setState({ displayModal: false });
  };

  signupOnClick = () => {
    this.setState({ displayModal: true });
  };

  onFinish = (data) => {
    this.setState({ loading: true });

    signup(data)
      .then(() => {
        this.setState({ displayModal: false });
        message.success('Signup successful');
      })
      .catch((error) => {
        message.error(error.message);
      })
      .finally(() => {
        this.setState({ loading: false });
      });
  };

  render() {
    return (
      <>
        <Button shape="round" type="primary" onClick={this.signupOnClick}>
          Register
        </Button>

        <Modal
          title="Register"
          open={this.state.displayModal}
          onCancel={this.handleCancel}
          footer={null}
          destroyOnClose
        >
          <Form
            name="normal_register"
            initialValues={{ remember: true }}
            onFinish={this.onFinish}
            preserve={false}
          >
            <Form.Item
              name="email"
              rules={[
                { required: true, message: 'Please input your Email!' },
                { type: 'email', message: 'Please enter a valid email!' },
              ]}
            >
              <Input prefix={<UserOutlined />} placeholder="Email" />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: 'Please input your Password!' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Password"
              />
            </Form.Item>

            <Form.Item
              name="first_name"
              rules={[
                { required: true, message: 'Please input your First Name!' },
              ]}
            >
              <Input placeholder="First Name" />
            </Form.Item>

            <Form.Item
              name="last_name"
              rules={[
                { required: true, message: 'Please input your Last Name!' },
              ]}
            >
              <Input placeholder="Last Name" />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={this.state.loading}
              >
                Register
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </>
    );
  }
}

export default SignupForm;
