import DashboardController from './DashboardController'
import ShipmentController from './ShipmentController'
import ChatController from './ChatController'
import BookController from './BookController'
import StockController from './StockController'
import ReportController from './ReportController'
import PasswordController from './PasswordController'
const Warehouse = {
    DashboardController: Object.assign(DashboardController, DashboardController),
ShipmentController: Object.assign(ShipmentController, ShipmentController),
ChatController: Object.assign(ChatController, ChatController),
BookController: Object.assign(BookController, BookController),
StockController: Object.assign(StockController, StockController),
ReportController: Object.assign(ReportController, ReportController),
PasswordController: Object.assign(PasswordController, PasswordController),
}

export default Warehouse