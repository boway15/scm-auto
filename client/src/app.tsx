import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Layout from './components/Layout';
import NotFound from './pages/NotFound/NotFound';
import Home from './pages/Home/Home';
import DataPage from './pages/DataPage/DataPage';
import ImportCenter from './pages/ImportCenter/ImportCenter';
import AiCenter from './pages/AiCenter/AiCenter';
import RoleWorkbench from './pages/RoleWorkbench/RoleWorkbench';
import LogisticsOverview from './pages/LogisticsOverview/LogisticsOverview';

const RoutesComponent = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        
        {/* 基础数据 */}
        <Route path="master/skus" element={<DataPage pageKey="/master/skus" />} />
        <Route path="master/platform-mappings" element={<DataPage pageKey="/master/platform-mappings" />} />
        <Route path="master/factories" element={<DataPage pageKey="/master/factories" />} />
        <Route path="master/sku-factories" element={<DataPage pageKey="/master/sku-factories" />} />
        <Route path="master/warehouses" element={<DataPage pageKey="/master/warehouses" />} />
        <Route path="imports" element={<DataPage pageKey="/imports" />} />
        <Route path="imports/center" element={<ImportCenter />} />
        
        {/* 销量预测 */}
        <Route path="forecast/sales-data" element={<DataPage pageKey="/forecast/sales-data" />} />
        <Route path="forecast/settings" element={<DataPage pageKey="/forecast/settings" />} />
        <Route path="forecast/results" element={<DataPage pageKey="/forecast/results" />} />
        
        {/* 库存管理 */}
        <Route path="inventory/overview" element={<DataPage pageKey="/inventory/overview" />} />
        <Route path="inventory/alerts" element={<DataPage pageKey="/inventory/alerts" />} />
        <Route path="inventory/transactions" element={<DataPage pageKey="/inventory/transactions" />} />
        
        {/* PMC计划 */}
        <Route path="planning/recommendations" element={<DataPage pageKey="/planning/recommendations" />} />
        <Route path="planning/new" element={<DataPage pageKey="/planning/new" />} />
        <Route path="planning/orders" element={<DataPage pageKey="/planning/orders" />} />
        
        {/* 采购管理 */}
        <Route path="purchase/orders" element={<DataPage pageKey="/purchase/orders" />} />
        <Route path="purchase/payments" element={<DataPage pageKey="/purchase/payments" />} />
        <Route path="purchase/production" element={<DataPage pageKey="/purchase/production" />} />
        
        {/* 调拨分仓 */}
        <Route path="allocation/recommendations" element={<DataPage pageKey="/allocation/recommendations" />} />
        <Route path="allocation/containers" element={<DataPage pageKey="/allocation/containers" />} />
        <Route path="allocation/orders/demo" element={<DataPage pageKey="/allocation/orders/demo" />} />
        
        {/* 物流管理 */}
        <Route path="logistics/containers" element={<DataPage pageKey="/logistics/containers" />} />
        <Route path="logistics/overview" element={<LogisticsOverview />} />
        <Route path="logistics/bookings" element={<DataPage pageKey="/logistics/bookings" />} />
        <Route path="logistics/tracking" element={<DataPage pageKey="/logistics/tracking" />} />
        <Route path="logistics/receiving" element={<DataPage pageKey="/logistics/receiving" />} />

        {/* 智能中心与角色工作台 */}
        <Route path="ai/suggestions" element={<AiCenter />} />
        <Route path="workbench/:roleKey" element={<RoleWorkbench />} />
        
        {/* 数据看板 */}
        <Route path="dashboards/pmc" element={<DataPage pageKey="/dashboards/pmc" />} />
        <Route path="dashboards/purchase" element={<DataPage pageKey="/dashboards/purchase" />} />
        <Route path="dashboards/logistics" element={<DataPage pageKey="/dashboards/logistics" />} />
        <Route path="dashboards/executive" element={<DataPage pageKey="/dashboards/executive" />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default RoutesComponent;
