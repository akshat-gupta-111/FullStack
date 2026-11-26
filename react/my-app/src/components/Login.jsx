
function LoginPage(){
    return (
        <div id='login' class='min-h-160'>
        <label for='user'>User Name: </label>
        
        <input id='user' class="bg-white border"></input>
        <br/>
        <label for='pass'>Password: </label>
        <input id='pass' class="bg-white border"></input>
        </div>
    );
}

export default LoginPage;