import { Button, TextField } from '@mui/material'
import React from 'react'

const Login = () => {
  return (
    <div>
        <h1>Login page</h1>
        <TextField label='first name'variant='outlined'></TextField><br />
        
        <TextField label='last name'variant='outlined'></TextField><br />
        <TextField label='email'variant='outlined'></TextField><br />
        <TextField label='password'variant='outlined'></TextField>
        <Button variant='contained'>Login</Button>
    </div>
  )
}

export default Login