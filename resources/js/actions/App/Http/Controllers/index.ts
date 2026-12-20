import Auth from './Auth'
import Partner from './Partner'
import Warehouse from './Warehouse'
import Settings from './Settings'
const Controllers = {
    Auth: Object.assign(Auth, Auth),
Partner: Object.assign(Partner, Partner),
Warehouse: Object.assign(Warehouse, Warehouse),
Settings: Object.assign(Settings, Settings),
}

export default Controllers