import React from 'react'
import { Typography } from '@mui/material'
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
import { PATH } from '../../constants/routeConstants';
import MaterialInstitutionCard from './Common/MaterialInstitutionCard';
import { YEARMCQStyle } from '../YearMCQ/style';

export default function FreeMaterials() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Materials", path: "#" },
    { label: "Free Mock Test", path: PATH.FREE_MATERIALS },
  ];

  return (
    <YEARMCQStyle>
      <div className='bodystyle' style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <div style={{ padding: "25px" }}>
          <CustomBreadCrumbs items={BreadcrumbItems} />
        </div>
        <div className='title'>
          <Typography sx={{ fontWeight: 600, fontSize: "18px", paddingLeft: "15px" }}>Free Mock Test Materials</Typography>
        </div>
        
        <MaterialInstitutionCard 
          getApi="admin/get/A_ViewPmcqInstitution.php"
          insertApi="admin/post/A_InsertPmcqInstitution.php"
          deleteApi="admin/delete/A_deletePMCQInstitution.php"
          basePath="/free-materials-list"
          addLabel="Add Subject"
          categoryTitle="FREE"
        />
      </div>
    </YEARMCQStyle>
  )
}
