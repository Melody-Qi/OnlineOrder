import { Button, Drawer, List, message, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { checkout, getCart } from '../utils';

const { Text } = Typography;

const MyCart = () => {
  const [cartVisible, setCartVisible] = useState(false);
  const [cartData, setCartData] = useState();
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (!cartVisible) {
      return;
    }

    setLoading(true);
    getCart()
      .then((data) => {
        setCartData(data);
      })
      .catch((error) => {
        message.error(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [cartVisible]);

  const onCheckout = () => {
    setChecking(true);
    checkout()
      .then(() => {
        message.success('Successfully checkout');
        setCartData(undefined);
        setCartVisible(false);
      })
      .catch((error) => {
        message.error(error.message);
      })
      .finally(() => {
        setChecking(false);
      });
  };

  return (
    <>
      <Button type="primary" shape="round" onClick={() => setCartVisible(true)}>
        Cart
      </Button>

      <Drawer
        title="Shopping Cart"
        open={cartVisible}
        onClose={() => setCartVisible(false)}
        width={520}
        footer={
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text strong>Total: ${cartData?.total_price ?? 0}</Text>
            <div>
              <Button
                style={{ marginRight: 8 }}
                onClick={() => setCartVisible(false)}
              >
                Cancel
              </Button>
              <Button
                type="primary"
                loading={checking}
                disabled={
                  loading || (cartData?.order_items?.length ?? 0) === 0
                }
                onClick={onCheckout}
              >
                Checkout
              </Button>
            </div>
          </div>
        }
      >
        <List
          loading={loading}
          dataSource={cartData?.order_items ?? []}
          renderItem={(item) => (
            <List.Item key={item.order_item_id}>
              <List.Item.Meta
                title={item.menu_item_name}
                description={`Quantity: ${item.quantity}`}
              />
              <div>${item.price}</div>
            </List.Item>
          )}
        />
      </Drawer>
    </>
  );
};

export default MyCart;
