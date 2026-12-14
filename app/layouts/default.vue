<template>
   <div class="app-container">
      <SideBar hidden lg:flex /> 
      <!-- right Main Content -->
      <main class="main-content">
         <HeadBar/>
         <slot/>
      </main>
   </div>
</template>
