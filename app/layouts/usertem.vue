<template>
   <div class="app-container">
      <UserSideBar hidden lg:flex /> 
      <!-- right Main Content -->
      <main class="main-content">
         <UserHeadBar/>
         <slot/>
      </main>
   </div>
</template>