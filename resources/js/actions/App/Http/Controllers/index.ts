import Auth from './Auth'
import Admin from './Admin'
import Partner from './Partner'
import Warehouse from './Warehouse'
import Settings from './Settings'
const Controllers = {
    Auth: Object.assign(Auth, Auth),
Admin: Object.assign(Admin, Admin),
Partner: Object.assign(Partner, Partner),
Warehouse: Object.assign(Warehouse, Warehouse),
Settings: Object.assign(Settings, Settings),
}

export default Controllers