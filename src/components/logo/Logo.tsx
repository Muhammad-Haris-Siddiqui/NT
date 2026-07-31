import React from 'react'
import classes from './Logo.module.css';

const Logo:React.FC = () => {
    return (
        <div className={classes.logo}>
            <span className={classes['logo-text']} aria-label="NT company logo">NT</span>
        </div>
    )
}

export default Logo
