import { Row, Col } from 'antd';

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <Row gutter={16}>
        <Col xs={24} md={6}>
          <div style={{ background: "#f0f2f5", padding: "20px", textAlign: "center" }}>
            Column 1
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ background: "#f0f2f5", padding: "20px", textAlign: "center" }}>
            Column 2
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ background: "#f0f2f5", padding: "20px", textAlign: "center" }}>
            Column 3
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ background: "#f0f2f5", padding: "20px", textAlign: "center" }}>
            Column 4
          </div>
        </Col>
      </Row>
    </div>
  );
}
