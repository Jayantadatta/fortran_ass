program a7q2
    implicit none
    integer :: i, k, p
    real(8) :: a(4,5), row(5), x(4), m
    open(10, file='in7q2.txt')
    open(20, file='out7q2.txt')
    read(10,*) (a(i,1:4), i = 1, 4)
    a(:,5) = (/ sqrt(4*atan(1d0)), exp(-1d0), sqrt(2d0), -log(2d0) /)
    write(20,'(5f12.6)') (a(i,:), i = 1, 4)
    do k = 1, 3
        p = maxloc(abs(a(k:4,k)), 1) + k - 1
        row = a(k,:)
        a(k,:) = a(p,:)
        a(p,:) = row
        write(20,*) 'Step', k, ': interchange rows', k, p
        do i = k + 1, 4
            m = a(i,k)/a(k,k)
            a(i,:) = a(i,:) - m*a(k,:)
            write(20,*) 'Row', i, ' - m * row', k, '  m =', m
        end do
        write(20,'(5f12.6)') (a(i,:), i = 1, 4)
    end do
    x = 0
    do i = 4, 1, -1
        x(i) = (a(i,5) - sum(a(i,1:4)*x))/a(i,i)
    end do
    write(20,*) 'Solution'
    write(20,'(4f12.6)') x
end program a7q2
