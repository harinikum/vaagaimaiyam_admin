import React from 'react'
import { Typography } from '@mui/material'
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
import { PATH } from '../../constants/routeConstants';
import MaterialInstitutionCard from './Common/MaterialInstitutionCard';
import { SubjectMCQStyle } from '../SubjectMcq/style';

export default function TNTETMaterials() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Materials", path: "#" },
    { label: "TNTET", path: PATH.NEET_MATERIALS },
  ];

  return (
    <SubjectMCQStyle>
      <div className='bodystyle' style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <div style={{ padding: "25px" }}>
          <CustomBreadCrumbs items={BreadcrumbItems} />
        </div>
        <div className='title'>
          <Typography sx={{ fontWeight: 600, fontSize: "18px", paddingLeft: "15px" }}>TNTET Study Materials</Typography>
        </div>
        
        <MaterialInstitutionCard 
          getApi="admin/get/A_ViewPrelims.php"
          insertApi="admin/post/A_InsertPrelims.php"
          deleteApi="admin/delete/A_deletePrelims.php"
          basePath="/tntet-materials-list"
          addLabel="Add TNTET"
          categoryTitle="NEET"
        />
      </div>
    </SubjectMCQStyle>
  )
}
