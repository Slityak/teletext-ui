<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoIndexItem from '@/shared/components/DemoIndexItem.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="200" title="DEMÓK" :back="100" back-label="100 Obsah">
    <TtCol>
      <DemoIndexItem :page="201" title="PADDING ÉS MARGIN" />
      <DemoIndexItem :page="202" title="GRID" />
      <DemoIndexItem :page="203" title="JUSTIFY" />
      <DemoIndexItem :page="204" title="ITEMS ÉS SELF" />
      <DemoIndexItem :page="205" title="ARÁNYOS GROW, TÖRTEK" />
      <DemoIndexItem :page="206" title="MIN ÉS MAX MÉRET" />
      <DemoIndexItem :page="207" title="SORTÖRŐ SOR" />
      <DemoIndexItem :page="208" title="ABSZOLÚT POZÍCIÓ" />
      <DemoIndexItem :page="209" title="CSONKÍTÁS" />
      <DemoIndexItem :page="210" title="SORKIZÁRÁS, NAGYBETŰ" />
      <DemoIndexItem :page="211" title="NOWRAP ÉS PRE" />
      <DemoIndexItem :page="212" title="TÖRÉSPONTOK" />
      <DemoIndexItem :page="213" title="KONTÉNER-LEKÉRDEZÉS" />
      <DemoIndexItem :page="214" title="HOVER ÉS FÓKUSZ" />
      <DemoIndexItem :page="215" title="ELREJTÉS" />
      <DemoIndexItem :page="216" title="KERET ÉS ELVÁLASZTÓ" />
      <DemoIndexItem :page="217" title="TÉMA" />
    </TtCol>
  </DemoPage>
</template>
