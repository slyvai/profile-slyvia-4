import React from 'react';
import { Typography, Divider, Space, Button, Card } from 'antd';
import Head from 'next/head';

const StudentProfilePage = () => {
  return (
    <>
      <Head>
        <title>Student Profile</title>
      </Head>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '20px' }}>
        <Card title="Student Profile">
          <Typography.Title level={2}>Slyvia</Typography.Title>
          
          <Typography.Paragraph>
            Computer Science student with interest in web development.
          </Typography.Paragraph>

          <Divider />

          <Space>
            <Button type="primary">Edit</Button>
            <Button danger>Delete</Button>
          </Space>
        </Card>
      </div>
    </>
  );
};

export default StudentProfilePage;
