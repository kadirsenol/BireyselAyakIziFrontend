import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { BaseService } from '../base-service/base.service';
import { CompanyDto } from '../../service-models/dto/companyDto';
import { CompanySearch } from '../../service-models/request/companySearch';
import { CompanyListItem } from '../../service-models/response/ListItem/companyListItem';
import { CompanyItem } from '../../service-models/response/Item/companyItem';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CompanyService extends BaseService<CompanyDto, CompanySearch, CompanyListItem, CompanyItem> {
  constructor(http: HttpClient) { super(http, environment.apiUrls.Co2Api, 'company') }
  // getTradeTypes(parameterProductTypeID: number | undefined): Observable<SearchResponse<ParameterTreeItem>> {
  //   return this.http.get<ServiceResult<SearchResponse<ParameterTreeItem>>>(`${this.baseUrl}/${this.endpoint}/trade-types/${parameterProductTypeID}`).pipe(map(response => {
  //     if (response.isSuccess && response.resultObject) return response.resultObject;
  //     else throw new Error(response.message);
  //   }));
  // }
  // setTradeTypes(request: CompanyParameterDto | undefined): Observable<any> {
  //   return this.http.post<ServiceResult<any>>(`${this.baseUrl}/${this.endpoint}/trade-types/`, request).pipe(map(response => {
  //     if (response.isSuccess && response.resultObject) return response.resultObject;
  //     else throw new Error(response.message);
  //   })
  //   );
  // }
  // getMainCompany(): Observable<DetailResponse<CompanyItem>> {
  //   return this.http.get<ServiceResult<DetailResponse<CompanyItem>>>(`${this.baseUrl}/${this.endpoint}/company`, { headers: this.headers }).pipe(map(response => {
  //     if (response.isSuccess) return response.resultObject!;
  //     else throw new Error(response.message);
  //   }));
  // }
}