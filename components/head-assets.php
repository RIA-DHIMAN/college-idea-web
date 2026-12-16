<?php
$pageType = basename($_SERVER['SCRIPT_NAME'], '.php');
if ($pageType === 'index') {
  $pageType = 'home';
}
?>
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    corePlugins: { preflight: false },
    theme: {
      extend: {
        colors: { primary: 'rgb(159, 28, 51)', secondary: '#fbf3f3', surface: '#f9f9f9' },
        fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Archivo', 'DM Sans', 'sans-serif'] }
      }
    }
  };
</script>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;1,9..40,400&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="./assets/css/site.css?v=43" />
