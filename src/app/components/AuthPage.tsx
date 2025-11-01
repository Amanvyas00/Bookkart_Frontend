import { Dialog } from '@radix-ui/react-dialog';
import React, { useState } from 'react'

interface LoginProps {
    isLoginOpen: boolean;
    setIsLoginOpen: (open:boolean) => void;
}

const AuthPage:React.FC<LoginProps> = ({isLoginOpen, setIsLoginOpen}) => {
    const [currentTab, setCurrentTab]=useState<"login" | "signup" | "forgot">("login")
    const [showPassword,setShowPassword] = useState(false)
    const [forgotPassword,setForgotPassword] = useState(false)
    const [forgotPasswordSuccess,setForgotPasswordSuccess] = useState(false)
    const [signupLoading,setSignupLoading] = useState(false)
    const [googleLoading,setGoogleLoading] = useState(false)
  return (
    <div>
      <Dialog/>
    </div>
  )
}

export default AuthPage
