<template>
  <transition>
    <ui_main_card class="mb-4">
      <div class="row justify-content-center">
        <div class="col-md-10">
         
          <ul
            id="progress-bar"
            class="progressbar"
                        v-if="!order.store_deliver_order"

          >
            <!-- First step: Preparing -->
            <li
              :class="{
                active:
                  order.status === 'inprogress' ||
                  order.status === 'preparing' ||
                  order.status === 'received' ||
                  order.status === 'reachedStore' ||
                  order.status === 'finished' ||
                  order.status === 'prepared' ||
                  order.status === 'completed' ||
                  (order.needs_delivery &&
                    (order.status === 'delegate_delivered' ||
                      order.status === 'delivering' ||
                      order.status === 'reached_deliver_location')),
              }"
              v-if="order.status !== 'waitingForOrderDate'"
            >
              {{ $t("orders.preparing") }}
            </li>

            <!-- Waiting for Order Date -->

            <li
              :class="{
                active:
                  (order.product_type === 'events' &&
                    order.status === 'waitingForOrderDate') ||
                  order.status === 'inprogress' ||
                  order.status !== 'pending' ||
                  order.status === 'finished' ||
                  order.status === 'completed' ||
                  (order.needs_delivery &&
                    (order.status === 'delegate_delivered' ||
                      order.status === 'delivering' ||
                      order.status === 'reached_deliver_location')),
              }"
              v-if="
                order.status == 'waitingForOrderDate' &&
                order.product_type === 'events'
              "
            >
              {{ $t("orders.waitingForOrderDate") }}
            </li>

            <!-- Prepared -->
            <!-- <li
              :class="{
                active:
                  order.status === 'prepared' ||
                  order.status === 'received' ||
                  order.status === 'reachedStore' ||
                  order.status === 'finished' ||
                  order.status === 'completed',
              }"
            >
              {{ $t("orders.preparing") }}
            </li> -->
            <li
              v-if="!order.needs_delivery"
              :class="{
                active:
                  (order.needs_delivery &&
                    (order.status === 'delegate_delivered' ||
                      order.status === 'delivering' ||
                      order.status === 'reached_deliver_location')) ||
                  order.status === 'prepared' ||
                  order.status === 'received' ||
                  order.status === 'reachedStore' ||
                  order.status === 'finished' ||
                  order.status === 'completed',
              }"
            >
              {{ $t("orders.prepared") }}
            </li>
            <li
              v-else
              :class="{
                active:
                  order.status === 'received' ||
                  order.status === 'reachedStore' ||
                  order.status === 'finished' ||
                  order.status === 'completed' ||
                  (order.needs_delivery &&
                    (order.status === 'delegate_delivered' ||
                      order.status === 'delivering' ||
                      order.status === 'reached_deliver_location')),
              }"
            >
              {{ $t("orders.delegate_deliverd") }}
            </li>

            <!-- Reached Store -->
            <!-- (order.needs_delivery &&
                    (order.status === 'delegate_delivered' ||
                      order.status === 'delivering' ||
                      order.status === 'reached_deliver_location')) -->
            <li
              :class="{
                active:
                  order.status === 'received' ||
                  order.status === 'reachedStore' ||
                  order.status === 'finished' ||
                  order.status === 'completed',
              }"
            >
              <span v-if="order.needs_delivery">
                {{ $t("orders.received") }}
              </span>
              <span v-else>
                {{ $t("orders.reachedStore") }}
              </span>
            </li>
          </ul>
          <ul id="progress-bar" class="progressbar" v-else >

            <li
              :class="{
                active:
                  order.status === 'preparing' ||
                  order.status === 'prepared' ||
                  order.status === 'delivering' ||
                  order.status === 'reached_deliver_location' ||
                  order.status === 'finished'
              }"
            >
              {{ $t("orders.preparing") }}
            </li>

            <li
              :class="{
                active:
                 order.status === 'prepared' ||
                  order.status === 'delivering' ||
                  order.status === 'reached_deliver_location'  ||
                  order.status === 'finished'
              }"
            >
              {{ $t("orders.prepared") }}
            </li>
            <li
              :class="{
                active:
                  order.status === 'reached_deliver_location' ||
                  order.status === 'delivering' ||
                  order.status === 'finished'

              }"
            >
              {{ $t("orders.in_transit") }}
            </li>
            <li
              :class="{
                active: order.status === 'reached_deliver_location' ||
                  order.status === 'finished'

              }"
            >
              {{ $t("orders.delivered") }}
            </li>
          </ul> 
        </div>
      </div>
    </ui_main_card>
  </transition>
</template>
<script setup>
const props = defineProps({
  order: {
    type: Object,
    default: {},
  },
});
</script>

<style lang="scss">
.progressbar {
  margin: 20px auto;
  padding: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  list-style: none;
}
.progressbar li {
  flex: 1;
  text-align: center;
  text-transform: uppercase;
  color: black;
  position: relative;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0%;
  text-align: center;
  @media (max-width: 425px) {
    text-wrap: nowrap;
    font-size: 12px;
  }
}
.progressbar li:before {
  width: 25px;
  height: 25px;
  content: "";
  line-height: 30px;
  border: 1px solid #e9e6e6;
  background-color: white;
  display: block;
  text-align: center;
  margin: 0 auto 10px auto;
  border-radius: 50%;
  transition: all 0.8s;
  position: sticky;
  z-index: 2;
}
.progressbar li:after {
  content: "";
  width: 100%;
  height: 2px;
  border: 1px dashed #eeeeee;
  position: absolute;
  top: 12px;
  left: 0;
  /* z-index: -1; */
  transform: translateX(-50%);
}
.progressbar li:last-child:after {
  content: none;
}
.progressbar li.active:before {
  background-color: #f9b233;
  transition: all 0.8s;
}

.progressbar li.active:before {
  background-color: #f9b233;
  transition: all 0.8s;
}
</style>
