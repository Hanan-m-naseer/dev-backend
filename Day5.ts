// Exercise 1: Define an interface for a region request body
interface IRegionBody {
  // required: strRegionName, objCountry with intPk
  // optional: strRegionCode, datModifiedBy, intPk (for updates)
}

interface IRegionBody{
    strRegionName: string,
    objCountry:{ intPk:number},
    strRegionCode?:string,
    datModifiedBy?:string,
    intPk?:number
}
// Exercise 2: Write a type for the possible sort directions
type TSortDirection = "asc" | "desc";

// Exercise 3: Write a typed factory function
type TGetRegionDb = (params: {
  strConnection: string;
  intOffSet: number;
  intPerPage: number;
}) => Promise<Array<{ intPk: number; strRegionName: string }>>;


  function getListRegionUsecaseFactory({ getListRegionDb }: { getListRegionDb: TGetRegionDb }) {
  return async function getListRegionUsecase({ 
    source:{ strConnection = '' }={},
    objPagination: { intPageOffset = 0, intPerPage = 50 } = {},

   }={}) {
    const regions = await getListRegionDb({
      strConnection,
      intOffSet: intPageOffset,
      intPerPage: intPerPage
    });
    return regions;
  };
}


// Exercise 4: Add correct TypeScript types to this function:

type TCreateRegionEntity = {
  strRegionName: string;
  objCountry: {
    intPk: number;
    strCountryName?: string;
  };
  strRegionCode: string;
};
function createRegionEntity({ strRegionName, objCountry, strRegionCode, }: TCreateRegionEntity) {
  return {
    strRegionName,
    objCountry,
    strRegionCode,
  };
}