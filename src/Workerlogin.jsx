import React from 'react'
import { Button, Card, CardBody, CardImg, Col, Form, FormControl, FormLabel,Row } from 'react-bootstrap'

export default function Workerlogin() {
  return (
    <div className='vh-100 d-flex justify-content-center align-items-center'>
      <Card style={{ width: "80%", maxWidth: "900px" }}>
        <Row>
          <Col md={6}>
          <CardBody>
            <h3 className="text-center mb-4">USER LOGIN</h3>
            <Form>
              <FormLabel>Phone Number</FormLabel>
              <FormControl type='tel' placeholder='Phone Number' required name='phonenumber'></FormControl>
              <FormLabel>Password</FormLabel>
              <FormControl type='password' placeholder='********' required name='password'></FormControl>
              <div className='mt-2'>
                <a href='/'>Forgotten Password</a>
              </div>
              <Button type='submit' className='mt-2'>Login</Button>
              <div className='text-center'>
    <p>Don't Have Account? <a href='/workersignup'>Signup</a></p>
</div>
            </Form>
          </CardBody>
          </Col>
          <Col md={6}>
          <CardImg src='/login.jpg' alt='Login Image' style={{ height: "100%", objectFit: "cover" }}></CardImg>
          </Col>
        </Row>
      </Card>
    </div>
  )
}
