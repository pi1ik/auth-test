import { ConfigProvider } from "antd";
import "./App.css";
import { Auth } from "./pages/Auth/Auth";

function App() {
  return (
    <>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "SF Pro Text, sans-serif",
          },
          components: {
            Input: {
              fontFamily: "SF Pro Text, sans-serif",
            },
            Form: {
              margin: 10,
              itemMarginBottom: 16,
            },
          },
        }}
      >
        <Auth />
      </ConfigProvider>
    </>
  );
}

export default App;
