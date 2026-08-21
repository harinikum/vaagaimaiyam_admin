import React from 'react';
import { Typography } from '@mui/material';
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
import { PATH } from '../../constants/routeConstants';
import MaterialInstitutionCard from '../Materials/Common/MaterialInstitutionCard';
import { NonNursingMCQStyle } from '../Non_Nursing/style';

export default function UGVideos() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Videos", path: "#" },
    { label: "UG-TRB", path: PATH.UGVIDEOS },
  ];

  return (
    <NonNursingMCQStyle>
      <div className='bodystyle' style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <div style={{ padding: "25px" }}>
          <CustomBreadCrumbs items={BreadcrumbItems} />
        </div>
        <div className='title'>
          <Typography sx={{ fontWeight: 600, fontSize: "18px", paddingLeft: "15px" }}>UG-TRB Videos</Typography>
        </div>

        <MaterialInstitutionCard
          getApi="admin/get/A_ViewNonNursingCategory.php"
          insertApi="admin/post/A_InsertNonNursingCategory.php"
          deleteApi="admin/delete/A_deleteNonNursingCategory.php"
          basePath="/ug-videos-list"
          addLabel="Add UG-TRB"
          categoryTitle="UG"
        />
      </div>
    </NonNursingMCQStyle>
  );
}
