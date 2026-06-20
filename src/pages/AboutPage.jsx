import { Form, Input, Button } from "antd";
import { toast } from "react-toastify";

const About = () => {

    const onFinish = (values) => {
        console.log('Success:', values);
        toast.success("Registration successful");
    };
    
  return (
    <div style={{ width: 300, margin: "0 auto", marginBottom: 45 }}>

        <p style={{ fontSize: 40, padding: 10 }}>This is training project on React Router.</p>

        <h1 style={{ fontSize: 45, padding: 10 }}>if you want register ↓</h1>
        <Form layout="vertical" onFinish={onFinish}>

            <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: "Please input your name" }]}
            >
                <Input placeholder="Name" />
            </Form.Item>

            <Form.Item 
                label="Email" 
                name="email" 
                rules={[{ required: true, message: "Please input your email"},
                { pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" }]}
            >
                <Input placeholder="Email" />
            </Form.Item>   

            <Form.Item 
                label="Password" 
                name="password" 
                rules={[{ required: true, message: "Please input your password"}, 
                { min: 6, message: "Password must be at least 6 characters" }]}
            >
                <Input placeholder="Password" />
            </Form.Item> 

            <Form.Item
                label="Confirm Password"
                name="confirmPassword"
                dependencies={["password"]}
                rules={[
                    { required: true, message: "Please confirm your password" },
                    ({ getFieldValue }) => ({
                        validator(_, value) {
                            if (!value || getFieldValue("password") === value) {
                                return Promise.resolve();
                            };

                            return Promise.reject(
                                new Error("Passwords do not match")
                            );
                        },
                    }),
                ]}
            >
                <Input.Password placeholder="Confirm Password" />
            </Form.Item>

            <Form.Item>
                <Button type="primary" htmlType="submit">Submit</Button>
            </Form.Item> 

        </Form>
    </div>
  );
};

export default About;