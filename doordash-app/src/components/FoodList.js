import { PlusOutlined } from '@ant-design/icons';
import { Button, Card, List, message, Select, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { addItemToCart, getMenus, getRestaurants } from '../utils';

const { Option } = Select;

const AddToCartButton = ({ itemId }) => {
  const [loading, setLoading] = useState(false);

  const addToCart = () => {
    setLoading(true);
    addItemToCart(itemId)
      .then(() => {
        message.success('Successfully added item');
      })
      .catch((error) => {
        message.error(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Tooltip title="Add to shopping cart">
      <Button
        type="primary"
        icon={<PlusOutlined />}
        loading={loading}
        onClick={addToCart}
      />
    </Tooltip>
  );
};

const FoodList = () => {
  const [foodData, setFoodData] = useState([]);
  const [curRest, setCurRest] = useState();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingRest, setLoadingRest] = useState(false);

  useEffect(() => {
    setLoadingRest(true);
    getRestaurants()
      .then((data) => {
        setRestaurants(data);
      })
      .catch((error) => {
        message.error(error.message);
      })
      .finally(() => {
        setLoadingRest(false);
      });
  }, []);

  useEffect(() => {
    if (curRest === undefined) {
      setFoodData([]);
      return;
    }

    setLoading(true);
    getMenus(curRest)
      .then((data) => {
        setFoodData(data);
      })
      .catch((error) => {
        message.error(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [curRest]);

  return (
    <>
      <Select
        placeholder="Select a restaurant"
        style={{ width: 200 }}
        onChange={setCurRest}
        loading={loadingRest}
      >
        {restaurants.map((restaurant) => (
          <Option key={restaurant.id} value={restaurant.id}>
            {restaurant.name}
          </Option>
        ))}
      </Select>

      {curRest !== undefined && (
        <List
          style={{ marginTop: 20 }}
          loading={loading}
          grid={{ gutter: 16, column: 4 }}
          dataSource={foodData}
          renderItem={(item) => (
            <List.Item key={item.id}>
              <Card
                title={item.name}
                cover={<img alt={item.name} src={item.image_url} />}
                extra={<AddToCartButton itemId={item.id} />}
              >
                ${item.price}
              </Card>
            </List.Item>
          )}
        />
      )}
    </>
  );
};

export default FoodList;
