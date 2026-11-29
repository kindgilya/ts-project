import {
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  Divider,
  Image,
  Row,
  Space,
  Switch,
  Tooltip,
} from "antd";
import { ClockCircleOutlined, UserOutlined } from "@ant-design/icons";
import { useState } from "react";

const CardExample = () => {
  const [show, setShow] = useState(true);
  return (
    <Card
      title="Super Place 1"
      extra={<a href="#">More</a>}
      style={{ width: 400, backgroundColor: "#898989" }}
    >
      <Row gutter={24}>
        <Col span={3}>
          <Tooltip
            title={
              <Space>
                <Badge count={show ? 11 : 0} showZero color="#faad14" />
                <Badge count={show ? 25 : 0} />
                <Badge
                  count={
                    show ? (
                      <ClockCircleOutlined style={{ color: "#f5222d" }} />
                    ) : (
                      0
                    )
                  }
                />
                <Badge
                  className="site-badge-count-109"
                  count={show ? 109 : 0}
                  style={{ backgroundColor: "#52c41a" }}
                />
              </Space>
            }
          >
            <Avatar
              size={30}
              icon={<UserOutlined />}
              src="https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png"
            />
          </Tooltip>
        </Col>
        <Col span={21}>
          <Space>
            <Button onClick={() => {}} color="purple" variant="solid">
              Follow author!
            </Button>
            <Button onClick={() => {}} color="danger" variant="solid">
              Strike!
            </Button>
          </Space>
        </Col>
      </Row>
      <Divider variant="dotted" style={{ borderColor: "#000000" }}>
        Dotted
      </Divider>
      <Space orientation="vertical">
        <Image
          width="100%"
          alt="basic"
          src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
        />
        <Row gutter={24}>
          <Col span={24}>
            <Button
              onClick={() => {}}
              color="green"
              variant="solid"
              style={{ width: "100%" }}
            >
              Follow
            </Button>
          </Col>
        </Row>
      </Space>
    </Card>
  );
};

export default CardExample;
