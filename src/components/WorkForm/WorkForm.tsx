import {
  Badge,
  Checkbox,
  Form,
  Space,
  Flex,
  Divider,
  Slider,
  Button,
} from "antd";
import Title from "antd/es/typography/Title";

type TWorkStatus = "off" | "on";

type TInitialState = {
  workStatus: TWorkStatus[];
  memory: [number, number];
};

const WorkForm = () => {
  const handleSubmit = (data: TInitialState) => {
    console.log(data);
  };

  return (
    <div
      style={{ maxWidth: "350px", backgroundColor: "#999", padding: "10px" }}
    >
      <Form
        onFinish={handleSubmit}
        initialValues={{
          workStatus: [],
          memory: [0, 0],
        }}
      >
        <Title level={5}>Check your work status</Title>
        <Form.Item name="workStatus">
          <Checkbox.Group>
            <Flex gap={5}>
              <Checkbox value="off">
                <Space>
                  <Badge status="error" />
                  Off
                </Space>
              </Checkbox>
              <Checkbox value="on">
                <Space>
                  <Badge status="success" />
                  On
                </Space>
              </Checkbox>
            </Flex>
          </Checkbox.Group>
        </Form.Item>

        <Divider variant="dotted"></Divider>

        <Title level={5}>Check your memory</Title>
        <Form.Item name="memory">
          <Slider min={0} max={1024} />
        </Form.Item>
        <Space>
          <Button htmlType="reset" variant="solid" color="danger">
            reset
          </Button>
          <Button htmlType="submit" variant="solid" color="green">
            filter
          </Button>
        </Space>
      </Form>
    </div>
  );
};

export default WorkForm;
