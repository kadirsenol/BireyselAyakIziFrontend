import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { SearchResponse } from '../../service-models/contracts/search-response';
import { ServiceResult } from '../../service-models/contracts/service-result';
import { DetailResponse } from '../../service-models/contracts/detail-response';
import { CreateOrEditResponse } from '../../service-models/contracts/create-or-edit-response';
export class BaseService<T, SearchDto, ListItemDto, ItemDto> {
  constructor(protected http: HttpClient, protected baseUrl: string, protected endpoint: string) { }
  protected headers = { 'ApiKey': localStorage.getItem("apiKey") ?? '' };
  getAll(searchDto?: SearchDto): Observable<SearchResponse<ListItemDto>> {
    const params = new HttpParams({ fromObject: { ...searchDto as any } });
    return this.http.get<ServiceResult<SearchResponse<ListItemDto>>>(`${this.baseUrl}/${this.endpoint}`, { headers: this.headers, params }).pipe(map(response => {
      if (response.isSuccess && response.resultObject) return response.resultObject;
      else throw new Error(response.message);
    }));
  }
  getById(id: number): Observable<DetailResponse<T>> {
    return this.http.get<ServiceResult<DetailResponse<T>>>(`${this.baseUrl}/${this.endpoint}/get?ID=${id}`, { headers: this.headers }).pipe(map(response => {
      if (response.isSuccess) return response.resultObject!;
      else throw new Error(response.message);
    }));
  }
  info(id: number): Observable<DetailResponse<ItemDto>> {
    return this.http.get<ServiceResult<DetailResponse<ItemDto>>>(`${this.baseUrl}/${this.endpoint}/info?ID=${id}`, { headers: this.headers }).pipe(map(response => {
      if (response.isSuccess) return response.resultObject!;
      else throw new Error(response.message);
    }));
  }
  create(item: T): Observable<CreateOrEditResponse> {
    return this.http.post<ServiceResult<CreateOrEditResponse>>(`${this.baseUrl}/${this.endpoint}`, item, { headers: this.headers }).pipe(map(response => {
      if (response.isSuccess) return response.resultObject!;
      else throw new Error(response.message);
    }));
  }
  update(id: number, item: T): Observable<T> {
    return this.http.put<ServiceResult<T>>(`${this.baseUrl}/${this.endpoint}/${id}`, item, { headers: this.headers }).pipe(map(response => {
      if (response.isSuccess) return response.resultObject!;
      else throw new Error(response.message);
    }));
  }
  delete(id: number): Observable<any> {
    return this.http.delete<ServiceResult<any>>(`${this.baseUrl}/${this.endpoint}/${id}`, { headers: this.headers }).pipe(map(response => {
      if (response.isSuccess) return response.resultObject!;
      else throw new Error(response.message);
    }));
  }
}