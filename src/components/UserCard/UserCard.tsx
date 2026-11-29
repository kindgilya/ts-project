import styles from "./userCard.module.scss";
import type { TUser } from "../../types/user";
import {
  Avatar,
  Button,
  Card,
  Descriptions,
  Space,
  Tag,
  Typography,
} from "antd";
import { UserOutlined } from "@ant-design/icons";
import { Link } from "react-router";

const { Text } = Typography;

type TProps = {
  user: TUser;
};

const UserCard = ({ user }: TProps) => {
  const formatDate = (date: string) => new Date(date).toLocaleString("ru-RU");

  return (
    <Card
      hoverable
      title={
        <Space>
          <Avatar src={user.avatarUrl} icon={<UserOutlined />} />
          <Text strong>{user.fullName}</Text>
        </Space>
      }
      extra={
        <Tag color={user.status === "active" ? "green" : "default"}>
          {user.status}
        </Tag>
      }
    >
      <Descriptions column={1} size="small">
        <Descriptions.Item label="ID">{user.id}</Descriptions.Item>

        <Descriptions.Item label="Email">
          <Text copyable>{user.email}</Text>
        </Descriptions.Item>

        <Descriptions.Item label="Телефон">
          <Text copyable>{user.phone}</Text>
        </Descriptions.Item>

        <Descriptions.Item label="Роль">
          <Tag color="blue">{user.role}</Tag>
        </Descriptions.Item>

        <Descriptions.Item label="Дата регистрации">
          {formatDate(user.createdAt)}
        </Descriptions.Item>

        <Descriptions.Item label="Последняя активность">
          {formatDate(user.lastActivityAt)}
        </Descriptions.Item>
      </Descriptions>

      <div
        style={{
          marginTop: 16,
          borderTop: "1px dashed #d9d9d9",
          paddingTop: 12,
        }}
      >
        <Space orientation="horizontal">
          <Button color="danger" variant="solid" onClick={() => {}}>
            block/unblock
          </Button>
          <Link to={`/users/${user.id}`}>
            <Button color="blue" variant="solid">
              Details
            </Button>
          </Link>
        </Space>
      </div>
    </Card>
  );
};

export default UserCard;
