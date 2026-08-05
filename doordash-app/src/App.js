import { useState } from 'react';
import { Layout, Typography } from 'antd';
import FoodList from './components/FoodList';
import LoginForm from './components/LoginForm';
import MyCart from './components/MyCart';
import SignupForm from './components/SignupForm';

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const [authed, setAuthed] = useState(false);

  return (
    <Layout style={{ height: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Title level={2} style={{ color: 'white', margin: 0 }}>
          Lai Food
        </Title>
        {authed ? <MyCart /> : <SignupForm />}
      </Header>

      <Content
        style={{
          padding: 50,
          maxHeight: 'calc(100% - 64px)',
          overflowY: 'auto',
        }}
      >
        {authed ? <FoodList /> : <LoginForm onSuccess={() => setAuthed(true)} />}
      </Content>
    </Layout>
  );
}

export default App;
