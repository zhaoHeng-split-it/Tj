import * as XLSX from 'xlsx'
// range示例[{ s: { r: 0, c: 0 }, e: { r: 0, c: 0 } }] （s: start, e:end, r: row, c: cloum）
export default function exportExcel (filename, data, type, range = []) {
  // 将数组对象转换为工作表数据
  let worksheetData = null
  console.log(data)
  if (type === 'aoa') {
    worksheetData = XLSX.utils.aoa_to_sheet(data)
  } else if (type === 'json') {
    worksheetData = XLSX.utils.json_to_sheet(data)
  } else if (type === 'table') {
    worksheetData = XLSX.utils.table_to_sheet(data)
  }
  // const worksheetData = XLSX.utils.json_to_sheet(data)
  // 合并表头单元格
  worksheetData['!merges'] = range
  // 创建工作簿和工作表
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheetData, filename)
  XLSX.writeFile(workbook, `${filename}.xlsx`, { compression: true })
}
