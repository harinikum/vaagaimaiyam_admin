import React from 'react';
import { Typography } from '@mui/material';
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
import { PATH } from '../../constants/routeConstants';
import MaterialInstitutionCard from '../Materials/Common/MaterialInstitutionCard';
import { ModelMockStyle } from '../Modelmock/style';

export default function TNSETVideos() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Videos", path: "#" },
    { label: "TNSET", path: PATH.TNSETVIDEOS },
  ];

  return (
    <ModelMockStyle>
      <div className='bodystyle' style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <div style={{ padding: "25px" }}>
          <CustomBreadCrumbs items={BreadcrumbItems} />
        </div>
        <div className='title'>
          <Typography sx={{ fontWeight: 600, fontSize: "18px", paddingLeft: "15px" }}>TNSET Videos</Typography>
        </div>

        <MaterialInstitutionCard
          getApi="admin/get/A_ViewModelMockInstitution.php"
          insertApi="admin/post/A_InsertModelMockInstitution.php"
          deleteApi="admin/delete/A_deleteModelMockCategory.php"
          basePath="/tnset-videos-list"
          addLabel="Add Subject"
          categoryTitle="TNSET"
        />
      </div>
    </ModelMockStyle>
  );
}
