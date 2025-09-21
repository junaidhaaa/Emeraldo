import { Button, TextField } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
  return (
    <div>
        <h1>SignUp page</h1>
                <TextField label='name'variant='outlined'></TextField>
                <TextField label='email'variant='outlined'></TextField>
                <TextField label='password'variant='outlined'></TextField>
                <Link to='/login'>
                <Button variant='contained'>Login</Button>
                </Link>
    </div>
  )
}

export default SignUp