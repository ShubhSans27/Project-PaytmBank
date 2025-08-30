import { AppBar } from "../componentt/AppBar";
import { Balance } from "../componentt/Balancce";
import { Users } from "../componentt/User";



export function Dashboard(){
    return <div>
        <AppBar/>
        <div className="m-8">
            <Balance value={"10000"}/>
            <Users />
        </div>
    </div>
}