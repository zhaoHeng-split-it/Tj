import commonUtils from '@/utils/common'

export default {
  data () {
    return {
      pickerOptions: commonUtils.getFullPickerOptions()
    }
  },
  activated () {
    this.searchForm.tjDate = [this.moment().subtract(1, 'year').format('YYYY-MM-DD'), this.moment().format('YYYY-MM-DD')]
  }
}