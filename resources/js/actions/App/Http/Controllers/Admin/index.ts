import DashboardController from './DashboardController'
import PartnerController from './PartnerController'
import ShipmentController from './ShipmentController'
import ChatController from './ChatController'
import PartnerOrderController from './PartnerOrderController'
import QrisController from './QrisController'
import FinanceController from './FinanceController'
import ReportController from './ReportController'
import CatalogController from './CatalogController'
import InventoryController from './InventoryController'
import SecurityController from './SecurityController'
import SettingsController from './SettingsController'
const Admin = {
    DashboardController: Object.assign(DashboardController, DashboardController),
PartnerController: Object.assign(PartnerController, PartnerController),
ShipmentController: Object.assign(ShipmentController, ShipmentController),
ChatController: Object.assign(ChatController, ChatController),
PartnerOrderController: Object.assign(PartnerOrderController, PartnerOrderController),
QrisController: Object.assign(QrisController, QrisController),
FinanceController: Object.assign(FinanceController, FinanceController),
ReportController: Object.assign(ReportController, ReportController),
CatalogController: Object.assign(CatalogController, CatalogController),
InventoryController: Object.assign(InventoryController, InventoryController),
SecurityController: Object.assign(SecurityController, SecurityController),
SettingsController: Object.assign(SettingsController, SettingsController),
}

export default Admin