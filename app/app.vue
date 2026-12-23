
<template>
  <Header/>
  <Hamburger />
  <main>
    <Hero />
    <Servers />
    <About />
    <Gallery />
    <Play />
    <Enjoy />
    <Modal type="register" class="primary">
    </Modal>
    <Modal type="install" class="primary">
      <InstallModal />
    </Modal>
  </main>
</template>

<script setup lang="ts">

import { Hero, Servers, About, Gallery, Play, Enjoy } from './views/index.ts'
import Modal from './composables/useModal.vue';

import Header from './components/shared/header.vue';
import InstallModal from './modal/install.modal.vue';
import Hamburger from './components/hamburger/hamburger.vue';

</script>