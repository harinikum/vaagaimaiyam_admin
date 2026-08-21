import React from 'react'
import { Typography } from '@mui/material'
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
import { PATH } from '../../constants/routeConstants';
import MaterialInstitutionCard from './Common/MaterialInstitutionCard';
import { ModelMockStyle } from '../Modelmock/style';

export default function TamilMaterials() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Materials", path: "#" },
    { label: "கட்டாயத் தமிழ் தகுதி தேர்வு", path: PATH.TAMIL_MATERIALS },
  ];

  return (
    <ModelMockStyle>
      <div className='bodystyle' style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <div style={{ padding: "25px" }}>
          <CustomBreadCrumbs items={BreadcrumbItems} />
        </div>
        <div className='title'>
          <Typography sx={{ fontWeight: 600, fontSize: "18px", paddingLeft: "15px" }}>கட்டாயத் தமிழ் தகுதி தேர்வு Materials</Typography>
        </div>

        <MaterialInstitutionCard
          getApi="admin/get/A_ViewMains.php"
          insertApi="admin/post/A_InsertMainsInstitution.php"
          deleteApi="admin/delete/A_deleteMains.php"
          basePath="/tamil-materials-list"
          addLabel="Add Subject"
          categoryTitle="MAINS"
        />
      </div>
    </ModelMockStyle>
  )
}
