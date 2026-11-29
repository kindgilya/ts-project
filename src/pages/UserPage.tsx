// UserDetailPage.tsx
import React from "react";
import {
  Card,
  Row,
  Col,
  Avatar,
  Typography,
  Tag,
  Statistic,
  Progress,
  Table,
  Tabs,
  Descriptions,
  Space,
  Badge,
  Divider,
  Button,
  Tooltip,
  theme,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  WalletOutlined,
  StarOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
  IdcardOutlined,
  CreditCardOutlined,
} from "@ant-design/icons";
import type { TUserDetail, TRide } from "../types";
import styles from "./userPage.module.scss";
import { useParams } from "react-router";
import { useGetUserByIdQuery } from "../services/api/usersApi";

const { Title, Text } = Typography;

// type TProps = {
//   user: TUserDetail;
// };

const statusTag: Record<string, { color: string; label: string }> = {
  active: { color: "green", label: "Активен" },
  blocked: { color: "red", label: "Заблокирован" },
  deleted: { color: "default", label: "Удалён" },
};

const roleLabel: Record<string, string> = {
  client: "Клиент",
  tech: "Техсотрудник",
  admin: "Администратор",
};

const rideStatusTag: Record<string, { color: string; label: string }> = {
  completed: { color: "green", label: "Завершена" },
  cancelled: { color: "orange", label: "Отменена" },
  active: { color: "blue", label: "Идёт" },
};

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const fmt = (v: number) => v.toLocaleString("ru-RU");

const ridesColumns = [
  {
    title: "Самокат",
    dataIndex: "scooterId",
    key: "scooterId",
    render: (id: string) => <Text strong>#{id}</Text>,
  },
  {
    title: "Статус",
    dataIndex: "status",
    key: "status",
    render: (status: TRide["status"]) => (
      <Tag color={rideStatusTag[status].color}>
        {rideStatusTag[status].label}
      </Tag>
    ),
  },
  {
    title: "Начало",
    dataIndex: "startedAt",
    key: "startedAt",
    render: fmtDate,
  },
  {
    title: "Дистанция",
    dataIndex: "distanceKm",
    key: "distanceKm",
    render: (v: number) => `${fmt(v)} км`,
  },
  {
    title: "Стоимость",
    dataIndex: "costRub",
    key: "costRub",
    render: (v: number) => `${fmt(v)} ₽`,
  },
  {
    title: "Оценка",
    dataIndex: "ratingGiven",
    key: "ratingGiven",
    render: (v: number | null) =>
      v !== null ? (
        <Space size={4}>
          <StarOutlined style={{ color: "#faad14" }} />
          <Text>{v}</Text>
        </Space>
      ) : (
        <Text type="secondary">—</Text>
      ),
  },
];

const UserPage = () => {
  const { id } = useParams();
  const { data: user, isLoading, isError } = useGetUserByIdQuery(id as string);

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  if (isError || !user) {
    return <div>Пользователь не найден</div>;
  }

  //   const { token } = theme.useToken();
  const status = statusTag[user.status];

  return (
    <div className={styles.page}>
      {/* Шапка профиля */}
      <Card className={`${styles.fadeIn} ${styles.headerCard}`}>
        <Row gutter={24} align="middle">
          <Col xs={24} sm={4} style={{ textAlign: "center" }}>
            <Badge
              count={<span className={styles.onlineDot} title="Онлайн" />}
              offset={[-4, 4]}
            >
              <Avatar size={96} src={user.avatarUrl} icon={<UserOutlined />} />
            </Badge>
          </Col>
          <Col xs={24} sm={14}>
            <Space orientation="vertical" size={4}>
              <Title level={3} style={{ margin: 0 }}>
                {user.fullName}
              </Title>
              <Space size={8} wrap>
                <Tag color={status.color}>{status.label}</Tag>
                <Tag color="geekblue">{roleLabel[user.role]}</Tag>
                <Tag color="purple">{user.registrationCity}</Tag>
              </Space>
              <Space orientation="vertical" size={2} style={{ marginTop: 8 }}>
                <Text type="secondary">
                  <MailOutlined style={{ marginRight: 6 }} />
                  {user.email}
                </Text>
                <Text type="secondary">
                  <PhoneOutlined style={{ marginRight: 6 }} />
                  {user.phone}
                </Text>
                <Text type="secondary">
                  <EnvironmentOutlined style={{ marginRight: 6 }} />В сервисе с{" "}
                  {fmtDate(user.createdAt)}
                </Text>
              </Space>
            </Space>
          </Col>
          <Col xs={24} sm={6}>
            <Space orientation="vertical" size={8} style={{ width: "100%" }}>
              <Statistic
                title="Баланс"
                value={user.balanceRub}
                suffix="₽"
                precision={2}
              />
              <Tooltip title="Бонусные баллы">
                <Space size={6}>
                  {/* <ThunderboltOutlined style={{ color: token.colorPrimary }} /> */}
                  <Text strong>{fmt(user.bonusPoints)}</Text>
                  <Text type="secondary">баллов</Text>
                </Space>
              </Tooltip>
              <Text type="secondary" style={{ fontSize: 12 }}>
                <ClockCircleOutlined style={{ marginRight: 4 }} />
                Был в сети: {fmtDate(user.lastActivityAt)}
              </Text>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Статистика */}
      <Row gutter={[16, 16]} className={styles.fadeIn}>
        <Col xs={12} sm={6}>
          <Card size="small" className={styles.statCard}>
            <Statistic title="Поездок всего" value={user.stats.totalRides} />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small" className={styles.statCard}>
            <Statistic
              title="Пройдено"
              value={user.stats.totalDistanceKm}
              suffix="км"
              precision={1}
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small" className={styles.statCard}>
            <Statistic
              title="Потрачено"
              value={user.stats.totalSpentRub}
              suffix="₽"
            />
          </Card>
        </Col>
        <Col xs={12} sm={6}>
          <Card size="small" className={styles.statCard}>
            <Statistic
              title="Средняя оценка"
              value={user.stats.avgRatingGiven}
              precision={1}
              suffix="/ 5"
            />
          </Card>
        </Col>
      </Row>

      {/* Вкладки с деталями */}
      <Card className={`${styles.fadeIn} ${styles.tabsCard}`}>
        <Tabs
          defaultActiveKey="rides"
          items={[
            {
              key: "rides",
              label: "Поездки",
              children: (
                <Table
                  rowKey="id"
                  size="small"
                  pagination={false}
                  columns={ridesColumns}
                  dataSource={user.recentRides}
                  locale={{ emptyText: "Поездок пока нет" }}
                />
              ),
            },
            {
              key: "documents",
              label: "Документы",
              children: (
                <Row gutter={[16, 16]}>
                  {user.documents.length === 0 && (
                    <Col span={24}>
                      <Text type="secondary">Документы не загружены</Text>
                    </Col>
                  )}
                  {user.documents.map((doc) => (
                    <Col xs={24} sm={12} key={doc.number}>
                      <Card size="small" className={styles.docCard}>
                        <Space orientation="vertical" size={4}>
                          <Space size={8}>
                            <IdcardOutlined />
                            <Text strong>
                              {doc.type === "passport"
                                ? "Паспорт"
                                : "Водительское удостоверение"}
                            </Text>
                            {doc.verified ? (
                              <Tag color="green">подтверждён</Tag>
                            ) : (
                              <Tag color="orange">на проверке</Tag>
                            )}
                          </Space>
                          <Text type="secondary">
                            Серия/номер: {doc.number}
                          </Text>
                          <Text type="secondary">
                            Действует до: {fmtDate(doc.expiresAt)}
                          </Text>
                        </Space>
                      </Card>
                    </Col>
                  ))}
                </Row>
              ),
            },
            {
              key: "wallet",
              label: "Кошелёк",
              children: (
                <Space
                  orientation="vertical"
                  size={16}
                  style={{ width: "100%" }}
                >
                  <Card size="small">
                    <Statistic
                      title="Баланс кошелька"
                      value={user.balanceRub}
                      suffix="₽"
                      precision={2}
                    />
                  </Card>
                  <Row gutter={[16, 16]}>
                    {user.paymentMethods.map((pm) => (
                      <Col xs={24} sm={8} key={pm.id}>
                        <Card size="small" className={styles.docCard}>
                          <Space size={8}>
                            <CreditCardOutlined />
                            <Text strong>
                              {pm.brand.toUpperCase()} •••• {pm.last4}
                            </Text>
                            {pm.isDefault && <Tag color="blue">основная</Tag>}
                          </Space>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                  {user.paymentMethods.length === 0 && (
                    <Text type="secondary">Платёжные методы не добавлены</Text>
                  )}
                </Space>
              ),
            },
            {
              key: "settings",
              label: "Настройки",
              children: (
                <Descriptions column={1} bordered size="small">
                  <Descriptions.Item label="Push-уведомления">
                    <Tag
                      color={
                        user.settings.notificationsEnabled ? "green" : "default"
                      }
                    >
                      {user.settings.notificationsEnabled
                        ? "включены"
                        : "выключены"}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Рассылка по email">
                    <Tag
                      color={
                        user.settings.emailNewsletter ? "green" : "default"
                      }
                    >
                      {user.settings.emailNewsletter ? "включена" : "выключена"}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Промо-уведомления">
                    <Tag
                      color={user.settings.pushOnPromo ? "green" : "default"}
                    >
                      {user.settings.pushOnPromo ? "включены" : "выключены"}
                    </Tag>
                  </Descriptions.Item>
                </Descriptions>
              ),
            },
            {
              key: "notes",
              label: "Заметки",
              children: (
                <Card size="small" className={styles.notesCard}>
                  <Text type="secondary">{user.notes}</Text>
                </Card>
              ),
            },
          ]}
        />
      </Card>

      {/* Заметка админа внизу */}
      <Divider />
      <Space style={{ justifyContent: "flex-end", width: "100%" }}>
        <Button>Заблокировать</Button>
        <Button type="primary">Редактировать</Button>
      </Space>
    </div>
  );
};

export default UserPage;
