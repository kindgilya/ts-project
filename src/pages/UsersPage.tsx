import { useGetUsersQuery } from "../services/api/usersApi";
import UserCard from "../components/UserCard/UserCard";
import { Row, Col, Card, Skeleton, Alert, Empty } from "antd";

const UsersPage = () => {
  const { data: users, isError, isLoading } = useGetUsersQuery(null, {});

  if (isError) {
    return (
      <Alert message="Ошибка загрузки пользователей" type="error" showIcon />
    );
  }

  if (!isLoading && !users?.length) {
    return <Empty description="Пользователи не найдены" />;
  }

  return (
    <Row gutter={[16, 16]}>
      {isLoading
        ? Array.from({ length: 8 }, (_, index) => (
            <Col key={index} xs={24} md={12} xl={8} xxl={6}>
              <Card>
                <Skeleton active avatar paragraph={{ rows: 6 }} />
              </Card>
            </Col>
          ))
        : users?.map((user) => (
            <Col key={user.id} xs={24} md={12} xl={8} xxl={6}>
              <UserCard user={user} />
            </Col>
          ))}
    </Row>
  );
};

export default UsersPage;
