import React from 'react'
import { Typography } from '@mui/material'
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
import { PATH } from '../../constants/routeConstants';
import MaterialInstitutionCard from './Common/MaterialInstitutionCard';
import { ModelMockStyle } from '../Modelmock/style';

export default function TNSETMaterials() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Materials", path: "#" },
    { label: "PG-TRB TEST BATCH", path: PATH.TNSET_MATERIALS },
  ];

  return (
    <ModelMockStyle>
      <div className='bodystyle' style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <div style={{ padding: "25px" }}>
          <CustomBreadCrumbs items={BreadcrumbItems} />
        </div>
        <div className='title'>
          <Typography sx={{ fontWeight: 600, fontSize: "18px", paddingLeft: "15px" }}>PG-TRB TEST BATCH Materials</Typography>
        </div>

        <MaterialInstitutionCard
          getApi="admin/get/A_ViewModelMockInstitution.php"
          insertApi="admin/post/A_InsertModelMockInstitution.php"
          deleteApi="admin/delete/A_deleteModelMockCategory.php"
          basePath="/tnset-materials-list"
          addLabel="Add Subject"
          categoryTitle="TNSET"
        />
      </div>
    </ModelMockStyle>
  )
}
