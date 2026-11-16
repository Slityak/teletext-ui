<script setup lang="ts">
import { TeletextPage, TtCol, TtRow } from '@teletext/ui'
import AdBanner from './components/footer/AdBanner.vue'
import ChannelBar from './components/footer/ChannelBar.vue'
import FastextNav from './components/footer/FastextNav.vue'
import ProgrammeList from './components/footer/ProgrammeList.vue'
import HomeHeader from './components/header/HomeHeader.vue'
import MtextLogo from './components/header/MtextLogo.vue'
import HomeMenu from './components/menu/HomeMenu.vue'
import HomeNews from './components/news/HomeNews.vue'
</script>

<template>
  <TeletextPage :number="100">
    <TtCol :h="1" />
    <HomeHeader />
    <TtRow grow bg="blue">
      <HomeMenu />
      <TtCol :w="2" />
      <HomeNews />
    </TtRow>
    <ChannelBar />
    <TtCol :h="0.33" bg="blue" />
    <TtCol :h="0.67" />
    <ProgrammeList />
    <TtCol :h="0.67" />
    <TtCol :h="0.33" bg="green" />
    <AdBanner />
    <FastextNav />

    <!-- mosaic art, drawn over the two logo boxes of the header -->
    <MtextLogo />
  </TeletextPage>
</template>
