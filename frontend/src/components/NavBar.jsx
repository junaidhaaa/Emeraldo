import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

export const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h1>Emeraldo</h1>  &nbsp; &nbsp;
                <Link to="/">
                <Button variant="contained">SignUp</Button> 
                </Link>

                <Link to="/login">
                 <Button variant="contained">Login</Button>
                 </Link>

            </Toolbar>
        </AppBar>
    </div>
  )
}
