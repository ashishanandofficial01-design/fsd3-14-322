const Login=() => {
    const handlelogin = (formData) => {
        // Handle login logic here
        const username = formData.get("username");
        const password = formData.get("password");
        console.log("Username:", username);
        console.log("Password:", password);
    };
    return (
        <div  >
            <form 
            action= {handlelogin}

            >
                <h2    >
                    Login form by React 19
                </h2>
            </form>
        </div>