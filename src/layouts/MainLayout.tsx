import {
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";
import { ConfigProvider, Layout, Menu, Space, type MenuProps } from "antd";
import cn from "classnames";
import styles from "./mainLayout.module.scss";
import { Link, Outlet, useLocation } from "react-router";

const items1: MenuProps["items"] = [
  {
    key: "users",
    icon: <UserOutlined />,
    label: <Link to={"users"}>users</Link>,
  },
  {
    key: "tasks",
    icon: <VideoCameraOutlined />,
    label: <Link to={"tasks"}>tasks</Link>,
  },
  {
    key: "contacts",
    icon: <UploadOutlined />,
    label: <Link to={"contacts"}>contacts</Link>,
  },
  {
    key: "skuters",
    icon: <UploadOutlined />,
    label: <Link to={"skuters"}>skuters</Link>,
  },
];

const getSelectedKey = (pathname) => {
  const path = pathname;
  if (path.startsWith("/users")) return "users";
  if (path.startsWith("/tasks")) return "tasks";
  if (path.startsWith("/contacts")) return "contacts";
  if (path.startsWith("/skuters")) return "skuters";
  return "";
};

const MainLayout = () => {
  const location = useLocation();
  const selectedKey = getSelectedKey(location.pathname);

  return (
    <Layout className={cn(styles[`main-layout`])}>
      <Layout.Sider className={cn(styles[`main-layout__sider`])} collapsible>
        <div style={{ padding: "10px" }}>
          <Space orientation="vertical" style={{ width: "100%" }}>
            <Link
              to={"/"}
              className="logo"
              style={{
                fontSize: "20px",
                display: "flex",
                gap: "5px",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <VideoCameraOutlined />
              <span className="logo__text-from">Video</span>
              <span className="logo__text-to">admin</span>
            </Link>
            <ConfigProvider
              theme={{
                components: {
                  Menu: {
                    colorBgContainer: "transparent",
                    //   itemColor: "#909090",
                  },
                },
              }}
            >
              <Menu
                mode="vertical"
                defaultSelectedKeys={["2"]}
                items={items1}
                style={{ flex: 1, minWidth: 0 }}
                selectedKeys={[selectedKey]}
              />
            </ConfigProvider>
          </Space>
        </div>
      </Layout.Sider>
      <Layout className={cn(styles[`main-layout__content`])}>
        <Outlet />
      </Layout>
    </Layout>
  );
};

export default MainLayout;
