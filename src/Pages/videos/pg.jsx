import React from 'react';
import { Typography } from '@mui/material';
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
import { PATH } from '../../constants/routeConstants';
import MaterialInstitutionCard from '../Materials/Common/MaterialInstitutionCard';
import { SubjectMCQStyle } from '../SubjectMcq/style';

export default function PGVideos() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Videos", path: "#" },
    { label: "PG-TRB", path: PATH.PGVIDEOS },
  ];

  return (
    <SubjectMCQStyle>
      <div className='bodystyle' style={{ backgroundColor: "white", minHeight: "100vh" }}>
        <div style={{ padding: "25px" }}>
          <CustomBreadCrumbs items={BreadcrumbItems} />
        </div>
        <div className='title'>
          <Typography sx={{ fontWeight: 600, fontSize: "18px", paddingLeft: "15px" }}>PG-TRB Videos</Typography>
        </div>

        <MaterialInstitutionCard
          getApi="admin/get/A_ViewSubWiseSubject.php"
          insertApi="admin/post/A_InsertSubWiseSubject.php"
          deleteApi="admin/delete/A_deleteSubWiseSubject.php"
          basePath="/pg-videos-list"
          addLabel="Add PG-TRB"
          categoryTitle="PG"
        />
      </div>
    </SubjectMCQStyle>
  );
}
